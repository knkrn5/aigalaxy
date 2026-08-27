import {
  NotFoundError,
  AuthenticationError,
  APIConnectionError,
  BadRequestError,
  OpenAI,
  APIError,
  InternalServerError,
} from "openai";
import { AppError } from "../dtos/appError.js";
import type { fullLlmConfigType } from "../configs/llmConfigs.js";

export type ExtractedFile =
  | {
      type: string;
      text: string;
    }[]
  | {
      type: string;
      image_url: { url: string };
    }[]
  | {
      type: string;
      video_url: { url: string };
    }[];

type openaiClientReturntype =
  | {
      type: "reasoning" | "content";
      value: string;
    }
  | {
      type: "fullMsg";
      value: {
        reasoning: string;
        content: string;
      };
    };

const openaiClientCache = new Map<string, OpenAI>();

const combineKeyAndUrl = (apiKey: string, baseUrl: string): string => {
  return `${apiKey}|${baseUrl}`;
};

const getOpenaiClient = (apiKey: string, baseUrl: string): OpenAI => {
  const combinedKeyAndUrl = combineKeyAndUrl(apiKey, baseUrl);
  const cachedClient = openaiClientCache.get(combinedKeyAndUrl);
  if (cachedClient) {
    return cachedClient;
  }

  const client = new OpenAI({
    apiKey: apiKey,
    baseURL: baseUrl,
    organization: "aigalaxy",
    project: "AIGalaxy",
    defaultHeaders: {
      "HTTP-Referer": "https://aigalaxy.tech",
      "X-Title": "AIGalaxy",
    },
  });

  openaiClientCache.set(combinedKeyAndUrl, client);
  return client;
};

export async function* openaiClientLlm(
  fullLlmConfig: fullLlmConfigType,
  topic: string,
  personaPrompt: string,
  stream: boolean,
  history: any[],
  signal: AbortSignal,
  files?: ExtractedFile,
): AsyncGenerator<openaiClientReturntype, void, unknown> {
  try {
    // console.log('full model config', fullLlmConfig);

    const openaiClient = getOpenaiClient(fullLlmConfig.apiKey, fullLlmConfig.baseUrl);

    const fullMsg = {
      reasoning: "",
      content: "",
    };

    /*   const content: Array<any> = [];

    const contentMsg = {
      type: "text",
      text: topic,
    };
    content.push(contentMsg);*/

    /*  if (files) {
      for (const file of files) {
        // const imageMsg = {
        //   type: 'image_url',
        //   image_url: {
        //     url: `data:image/png;base64,${img64}`
        //   }
        // };
        content.push(file);
      }
    } */

    const historyMessages: any[] = history
      // .filter(
      //   (msg): msg is { role: "system" | "user" | "assistant"; content: unknown } =>
      //     !!msg &&
      //     typeof msg === "object" &&
      //     typeof (msg as { role?: unknown }).role === "string" &&
      //     ["system", "user", "assistant"].includes((msg as { role: string }).role) &&
      //     "content" in (msg as Record<string, unknown>),
      // )
      .map((msg) => ({
        role: msg.role,
        content: msg.fullMsg.content,
      }));

    const messages: any[] = [
      { role: "system" as const, content: personaPrompt + `topic: ${topic}` },
      ...historyMessages,
      // { role: "user" as const, content: topic },
    ];

    // const alteredMsgs =
    //   messages.at(-1)?.role === "user"
    //     ? messages
    //     : [...messages, { role: "user" as const, content: topic }];

    const alteredMsgs =
      messages.at(-1)?.role === "user"
        ? messages
        : [...messages.slice(0, -1), { ...messages.at(-1), role: "user" as const }];

    const reasoningRequestConfig =
      fullLlmConfig.reasoning.isSupported && fullLlmConfig.reasoning.configKey
        ? {
            [fullLlmConfig.reasoning.configKey]: fullLlmConfig.reasoning.configValue,
          }
        : {};

    const completionPayload = {
      model: fullLlmConfig.model,
      messages: alteredMsgs,
      temperature: 1,
      // top_p: 0.01,
      // max_tokens: 1024,
      // reasoning_budget: 16384,
      // reasoning_effort: "high",
      // response_format: "streaming",
      ...reasoningRequestConfig,
    };

    if (stream) {
      const completion = await openaiClient.chat.completions.create(
        {
          ...completionPayload,
          stream: true,
        },
        { signal },
      );

      for await (const chunk of completion) {
        //extra check in race condition to avoid yielding after abort

        if (signal.aborted) {
          console.log("stream is aborted in for loop");
          completion.controller.abort();
          // return;
          break;
        }

        // console.log(chunk.choices[0]?.delta);

        if (fullLlmConfig.reasoning.isSupported) {
          const reasoning = chunk.choices[0]?.delta?.[fullLlmConfig.reasoning.responseField];
          // if (reasoning) process.stdout.write(reasoning);
          // if (reasoning) yield `REASONING: ${reasoning}\n\n`;
          if (reasoning) {
            fullMsg.reasoning += reasoning;
            yield { type: "reasoning", value: reasoning };
          }
        }

        const content = chunk.choices[0]?.delta?.content;
        // if (content) process.stdout.write(content);
        // if (content) yield `CONTENT: ${content}\n\n`;
        if (content) {
          fullMsg.content += content;
          yield { type: "content", value: content };
        }

        if (chunk.usage) {
          console.log("USAGE:", chunk.usage);

          console.log("Input tokens:", chunk.usage.prompt_tokens);
          console.log("Output tokens:", chunk.usage.completion_tokens);
          console.log("Total tokens:", chunk.usage.total_tokens);
        }
      }

      console.log("full msg after for loop in client");
      yield { type: "fullMsg", value: fullMsg };
    } else {
      const completion = await openaiClient.chat.completions.create(
        {
          ...completionPayload,
          stream: false,
        },
        { signal },
      );

      const completionContent = completion.choices[0]?.message?.content ?? "";
      // const completionContent2 = completion.choices[0]?.message?.reasoning ?? "";
      // process.stdout.write(`content: ${completionContent}`);
      // yield `CONTENT: ${completionContent}`;

      console.log(completion.usage);
      yield { type: "fullMsg", value: { reasoning: "", content: completionContent } };
    }

    console.log("full msg afte if-else in client", fullMsg);
    // yield { type: "fullMsg", value: fullMsg };
  } catch (err: any) {
    // console.log(err);

    if (signal?.aborted || err?.name === "AbortError" || err?.name === "APIUserAbortError") {
      console.log("signal aborted in openaiclient");
      return;
    }

    if (err instanceof NotFoundError) {
      throw new AppError({
        statusCode: 404,
        message: `Not Found ${fullLlmConfig.provider}: ${err.message}`,
        extraDetails: {
          llmProvider: fullLlmConfig.provider,
          llmProviderUrl: fullLlmConfig.baseUrl,
        },
        cause: err,
      });
    }

    if (err instanceof AuthenticationError) {
      throw new AppError({
        statusCode: 401,
        message: "Authentication failed, Possibly Invalid API key",
        extraDetails: {
          llmProvider: fullLlmConfig.provider,
          llmProviderUrl: fullLlmConfig.baseUrl,
        },
        cause: err,
      });
    }

    if (err instanceof APIConnectionError) {
      throw new AppError({
        statusCode: 503,
        message:
          fullLlmConfig.provider === "nvidia" || fullLlmConfig.provider === "hf"
            ? "Connection error, possibly Invalid base URL or network issue"
            : `Connection error: ${err.message}`,
        extraDetails: {
          llmProvider: fullLlmConfig.provider,
          llmProviderUrl: fullLlmConfig.baseUrl,
        },
        cause: err,
      });
    }

    if (err instanceof BadRequestError) {
      throw new AppError({
        statusCode: 400,
        message: `Bad Request ${fullLlmConfig.provider}: ${err.message}`,
        extraDetails: {
          llmProvider: fullLlmConfig.provider,
          llmProviderUrl: fullLlmConfig.baseUrl,
        },
        cause: err,
      });
    }

    if (err instanceof APIError) {
      throw new AppError({
        statusCode: 500,
        message: `APIError ${fullLlmConfig.provider}: ${err.message}`,
        extraDetails: {
          llmProvider: fullLlmConfig.provider,
          llmProviderUrl: fullLlmConfig.baseUrl,
        },
        cause: err,
      });
    }

    if (err instanceof InternalServerError) {
      throw new AppError({
        statusCode: 500,
        message: `${fullLlmConfig.provider}: ${err.message}`,
        extraDetails: {
          llmProvider: fullLlmConfig.provider,
          llmProviderUrl: fullLlmConfig.baseUrl,
        },
        cause: err,
      });
    }

    if (err instanceof Error) {
      throw new Error(`Error from ${fullLlmConfig.provider}: ${err.message}`, {
        cause: err,
      });
    }

    throw err;
  }
  // finally {
  //   console.log("full msg from openaiclient", fullMsg);
  //   // yield { type: "fullMsg", value: fullMsg };
  //   // return;
  // }
}
