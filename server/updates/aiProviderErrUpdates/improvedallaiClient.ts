import {
  NotFoundError,
  AuthenticationError,
  APIConnectionError,
  BadRequestError,
  OpenAI,
  APIError,
  InternalServerError
} from 'openai';
import { AppError } from '../dtos/appError.js';
import type { fullLlmConfigType } from '../configs/llmConfigs.js';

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
    organization: 'aigalaxy',
    project: 'AIGalaxy',
    defaultHeaders: {
      'HTTP-Referer': 'https://aigalaxy.tech',
      'X-Title': 'AIGalaxy'
    }
  });

  openaiClientCache.set(combinedKeyAndUrl, client);
  return client;
};

const buildContent = (question: string, image_b64?: string[]): Array<any> => {
  const content: Array<any> = [
    {
      type: 'text',
      text: question
    }
  ];

  if (image_b64) {
    for (const img64 of image_b64) {
      content.push(img64);
    }
  }

  return content;
};

const buildCompletionPayload = (
  fullLlmConfig: fullLlmConfigType,
  content: Array<any>
): any => {
  const reasoningRequestConfig =
    fullLlmConfig.reasoning.isSupported && fullLlmConfig.reasoning.configKey
      ? { [fullLlmConfig.reasoning.configKey]: fullLlmConfig.reasoning.configValue }
      : {};

  return {
    model: fullLlmConfig.model,
    messages: [
      { role: 'system' as const, content: 'u r assistance' },
      { role: 'user' as const, content: content }
    ],
    temperature: 1.0,
    top_p: 0.01,
    max_tokens: 8192,
    ...reasoningRequestConfig
  };
};

const handleStreamCompletion = async function* (
  completion: any,
  fullLlmConfig: fullLlmConfigType
) {
  for await (const chunk of completion) {
    if (fullLlmConfig.reasoning.isSupported) {
      const reasoning = chunk.choices[0]?.delta?.[fullLlmConfig.reasoning.responseField];
      if (reasoning) yield `REASONING: ${reasoning}\n\n`;
    }

    const content = chunk.choices[0]?.delta?.content;
    if (content) yield `CONTENT: ${content}\n\n`;
  }
};

const handleNonStreamCompletion = async function* (completion: any) {
  const completionContent = completion.choices[0]?.message?.content ?? '';
  yield `CONTENT: ${completionContent}`;
};

const mapErrorToAppError = (err: any, fullLlmConfig: fullLlmConfigType): Error => {
  if (err instanceof NotFoundError) {
    return new AppError({
      statusCode: 404,
      message: `Not Found ${fullLlmConfig.provider}: ${err.message}`,
      extraDetails: {
        llmProvider: fullLlmConfig.provider,
        llmProviderUrl: fullLlmConfig.baseUrl
      },
      cause: err
    });
  }

  if (err instanceof AuthenticationError) {
    return new AppError({
      statusCode: 401,
      message: 'Authentication failed, Possibly Invalid API key',
      extraDetails: {
        llmProvider: fullLlmConfig.provider,
        llmProviderUrl: fullLlmConfig.baseUrl
      },
      cause: err
    });
  }

  if (err instanceof APIConnectionError) {
    return new AppError({
      statusCode: 503,
      message:
        fullLlmConfig.provider === 'nvidia' || fullLlmConfig.provider === 'hf'
          ? 'Connection error, possibly Invalid base URL or network issue'
          : `Connection error: ${err.message}`,
      extraDetails: {
        llmProvider: fullLlmConfig.provider,
        llmProviderUrl: fullLlmConfig.baseUrl
      },
      cause: err
    });
  }

  if (err instanceof BadRequestError) {
    return new AppError({
      statusCode: 400,
      message: `Bad Request ${fullLlmConfig.provider}: ${err.message}`,
      extraDetails: {
        llmProvider: fullLlmConfig.provider,
        llmProviderUrl: fullLlmConfig.baseUrl
      },
      cause: err
    });
  }

  if (err instanceof APIError) {
    return new AppError({
      statusCode: 500,
      message: `APIError ${fullLlmConfig.provider}: ${err.message}`,
      extraDetails: {
        llmProvider: fullLlmConfig.provider,
        llmProviderUrl: fullLlmConfig.baseUrl
      },
      cause: err
    });
  }

  if (err instanceof InternalServerError) {
    return new AppError({
      statusCode: 500,
      message: `${fullLlmConfig.provider}: ${err.message}`,
      extraDetails: {
        llmProvider: fullLlmConfig.provider,
        llmProviderUrl: fullLlmConfig.baseUrl
      },
      cause: err
    });
  }

  if (err instanceof Error) {
    return new Error(`Error from ${fullLlmConfig.provider}: ${err.message}`, { cause: err });
  }

  return err;
};

export async function* openaiLibLlm(
  fullLlmConfig: fullLlmConfigType,
  question: string,
  stream: boolean = true,
  image_b64?: string[]
) {
  try {
    const openaiClient = getOpenaiClient(fullLlmConfig.apiKey, fullLlmConfig.baseUrl);
    const content = buildContent(question, image_b64);
    const completionPayload = buildCompletionPayload(fullLlmConfig, content);

    if (stream) {
      const completion = await openaiClient.chat.completions.create({
        ...completionPayload,
        stream: true
      });
      yield* handleStreamCompletion(completion, fullLlmConfig);
    } else {
      const completion = await openaiClient.chat.completions.create({
        ...completionPayload,
        stream: false
      });
      yield* handleNonStreamCompletion(completion);
    }
  } catch (err: any) {
    throw mapErrorToAppError(err, fullLlmConfig);
  }
}
