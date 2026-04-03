import { NotFoundError, AuthenticationError, APIConnectionError, BadRequestError, OpenAI } from 'openai';
import type { LlmConfigType } from '../../../src/configs/llm.configs.js';
import { AppError } from '../../../src/dtos/appError.js';

process.loadEnvFile('.env')

const client = new OpenAI({
  apiKey: process.env.NV_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1'
});

const stream = true;
const needReasoning = true;

export async function nimimg3(llmConfig?: LlmConfigType, question?: string, image_b64?: string[]) {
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
      needReasoning && llmConfig && llmConfig.reasoning.isSupported && llmConfig.reasoning.configKey
        ? { [llmConfig.reasoning.configKey]: llmConfig.reasoning.configValue }
        : {};

    const chatCompletionPayload = {
      // model: llmConfig.model,
      model: 'meta/llama-3.3-70b-instruct',
      messages: [
        { role: 'system' as const, content: 'u r assistance' },
        { role: 'user' as const, content: 'hiii' }
      ],
      temperature: 1.0,
      top_p: 0.01,
      max_tokens: 8192,
      ...reasoningRequestConfig
    };

    if (stream) {
      const completion = await client.chat.completions.create({
        ...chatCompletionPayload,
        stream: true
      });

      for await (const chunk of completion) {
        // console.log(chunk.choices[0]?.delta);

        if (llmConfig?.reasoning.isSupported) {
          const reasoning = chunk.choices[0]?.delta?.[llmConfig.reasoning.responseField];
          if (reasoning) process.stdout.write(reasoning);
          // if (reasoning) yield `REASONING: ${reasoning}\n\n`;
        }

        const content = chunk.choices[0]?.delta?.content;
         if (content) process.stdout.write(content);
        // if (content) yield `CONTENT: ${content}\n\n`;
      }
    } else {
      const completion = await client.chat.completions.create({
        ...chatCompletionPayload,
        stream: false
      });
      const content = completion.choices[0]?.message.content ?? '';
      process.stdout.write(`content: ${content}`);
      // yield `CONTENT: ${content}`;
    }
  } catch (err: any) {
    console.log(err);
    if (err instanceof NotFoundError) {
      throw new AppError({
        statusCode: 404,
        message: 'Model not found',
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

// BadRequestError: 400 /config/models/squirtle_instruct is not a multimodal model

nimimg3()