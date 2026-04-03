import { NotFoundError, AuthenticationError, APIConnectionError, BadRequestError, OpenAI } from 'openai';
import type { LlmConfigType } from '../../../src/configs/llm.configs.js';
import { AppError } from '../../../src/dtos/appError.js';

const getOpenaiClient = (apiKey: string, baseUrl: string): OpenAI => {
  return new OpenAI({
    apiKey: apiKey,
    baseURL: baseUrl,
    organization: 'aigalaxy',
    project: 'AIGalaxy',
    defaultHeaders: {
      'HTTP-Referer': 'https://aigalaxy.tech',
      'X-Title': 'AIGalaxy'
    }
  });
};

const llmProvidersAuthConfigs: Record<string, { apiKey: string; baseUrl: string }> = {
  nvidia: {
    apiKey: process.env.NVIDIA_API_KEY!,
    baseUrl: 'https://integrate.api.nvidia.com/v1'
  },
  or: {
    apiKey: process.env.OPEN_ROUTER!,
    baseUrl: 'https://openrouter.ai/api/v1'
  },
  hf: {
    apiKey: process.env.HF_TOKEN!,
    baseUrl: 'https://router.huggingface.co/v1'
  }
};

// export class Allaiclient {
//   private llmConfig: LlmConfigType;
//   private API_KEY: string;
//   private BASE_URL: string;

//   openaiClient = new OpenAI({
//     apiKey: Allaiclient.API_KEY,
//     baseURL: Allaiclient.BASE_URL
//   });

//   constructor(llmconfig: LlmConfigType) {
//     this.llmConfig = llmconfig;
//     this.API_KEY = llmconfig.config.apiKey;
//     this.BASE_URL = llmconfig.config.basUrl;
//   }

//   private static readonly stream: boolean = true;

export async function* testOpenaiLibLlm(llmConfig: LlmConfigType, question: string, stream: boolean = true, image_b64?: string[]) {
  const authConfig = llmProvidersAuthConfigs[llmConfig.provider];
  if (!authConfig) {
    throw new Error(`Unsupported provider: ${llmConfig.provider}`);
  }

  const openaiClient = getOpenaiClient(authConfig.apiKey, authConfig.baseUrl);

  const content: Array<any> = [];

  const contentMsg = {
    type: 'text',
    text: question
  };
  content.push(contentMsg);

  if (image_b64) {
    for (const img64 of image_b64) {
      // const imageMsg = {
      //   type: 'image_url',
      //   image_url: {
      //     url: `data:image/png;base64,${img64}`
      //   }
      // };
      content.push(img64);
    }
  }

  try {
    const reasoningRequestConfig =
      llmConfig.reasoning.isSupported && llmConfig.reasoning.configKey
        ? { [llmConfig.reasoning.configKey]: llmConfig.reasoning.configValue }
        : {};

    const completion = await openaiClient.chat.completions.create({
      model: llmConfig.model,
      // model: 'test',
      messages: [
        { role: 'system', content: 'u r assistance' },
        { role: 'user', content: content }
      ],
      // messages: [
      //   'test'
      // ],
      temperature: 1.0,
      top_p: 0.01,
      max_tokens: 8192,
      // reasoning_budget: 16384,
      ...reasoningRequestConfig,
      stream: stream
    });

    if (stream) {
      for await (const chunk of completion) {
        // console.log(chunk.choices[0]?.delta);

        if (llmConfig.reasoning.isSupported) {
          const reasoning = chunk.choices[0]?.delta?.[llmConfig.reasoning.responseField];
          // if (reasoning) process.stdout.write(reasoning);
          if (reasoning) yield `REASONING: ${reasoning}\n\n`;
        }

        const content = chunk.choices[0]?.delta?.content;
        //  if (content) process.stdout.write(content);
        if (content) yield `CONTENT: ${content}\n\n`;
      }
    } else {
      const content = completion.choices[0].message.content;
      // process.stdout.write(`content: ${content}`);
      yield `CONTENT: ${content}`;
    }
  } catch (err: any) {
    console.log(err);
    if (err instanceof NotFoundError) {
      throw new AppError({
        statusCode: 404,
        message: 'Model not found',
        details: {
          name: err.name,
          message: err.message
        },
        cause: err
      });
    }
    if (err instanceof AuthenticationError) {
      throw new AppError({
        statusCode: 401,
        message: 'Authentication failed, Invalid API key',
        cause: err
      });
    }
    if (err instanceof APIConnectionError) {
      throw new AppError({
        statusCode: 503,
        message: 'Connection error, possibly Invalid base URL or network issue',
        cause: err
      });
    }
    if (err instanceof BadRequestError) {
      throw new AppError({
        statusCode: 400,
        message: 'Bad request, please check your message input',
        cause: err
      });
    }

    throw new Error(`NimImg3 generation failed: ${err.message}`, { cause: err });
  }
}
// }
