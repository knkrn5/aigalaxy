import OpenAI from 'openai';
import type { LlmConfigType } from '../../../src/configs/llm.configs.js';

const openai = new OpenAI({
  apiKey: process.env.OPEN_ROUTER,
  baseURL: 'https://openrouter.ai/api/v1',
  organization: 'aigalaxy',
  project: 'AIGalaxy',
  defaultHeaders: {
    'HTTP-Referer': 'https://aigalaxy.tech',
    'X-Title': 'AIGalaxy'
  }
});

export async function* orchat1(llmConfig: LlmConfigType, question: string, image_b64?: string[]) {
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

  console.log('or model', llmConfig.model);

  try {
    const completion = await openai.chat.completions.create({
      model: llmConfig.model,
      messages: [
        { role: 'system', content: 'u r assistance' },
        { role: 'user', content: content }
      ],
      temperature: 1,
      top_p: 1,
      max_tokens: 16384,
      // reasoning: { enabled: true },
      // reasoning_effort: "high",
      // response_format: "streaming",
      stream: true
    });

    for await (const chunk of completion) {
      // console.log(chunk.choices[0]?.delta);

      if (llmConfig.reasoning.isSupported) {
        const reasoning = chunk.choices[0]?.delta?.[llmConfig.reasoning.responseField];
        // if (reasoning) process.stdout.write(reasoning);
        if (reasoning) yield `REASONING: ${reasoning}\n\n`;
      }

      const content = chunk.choices[0]?.delta?.content || '';
      // process.stdout.write(content);
      yield `CONTENT: ${content}\n\n`;
    }
  } catch (err) {
    console.log('or error:', err);
    if (err instanceof Error) {
      throw new Error(`ORChat1 generation failed: ${err.message}`, { cause: err });
    }
    throw err;
  }
}

// await orchat1("hii");
// BadRequestError: 400 test is not a valid model ID //for invalid model
// APIError: 405 status code (no body) // for invalid base url
// AuthenticationError: 401 Missing Authentication header // for invalid api key
//  BadRequestError: 400 messages.0: Invalid input: expected object, received string // for invalid messages format
//  BadRequestError:  400 Provider returned error\n  // for high model request error
// InternalServerError: 502 Provider returned error
