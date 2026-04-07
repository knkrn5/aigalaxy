import { readFile } from "node:fs/promises";
import OpenAI from "openai";
import type { LlmConfigType } from "../../../src/configs/llm.configs.js";

process.loadEnvFile(".env");

const client = new OpenAI({
  baseURL: "https://router.huggingface.co/v1",
  apiKey: process.env.HF_API_KEY,
});

const stream = true;

export async function hf1(llmConfig?: LlmConfigType, question?: string, image_b64?: string[]) {
  const content: Array<any> = [];

  const contentMsg = {
    type: "text",
    text: question,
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

  console.log("hf model", llmConfig?.model);

  try {
    const chatCompletion = await client.chat.completions.create({
      // model: llmConfig.model,
      model: "google/gemma-4-31B-it:fastest",
      messages: [
        {
          role: "system",
          content: "u r assistance",
        },
        {
          role: "user",
          content: "Hii",
        },
      ],
      // temperature: 1.0,
      // top_p: 0.01,
      // max_tokens: 8192,
      stream: stream,
    });

    if (stream)
      for await (const chunk of chatCompletion) {
        console.log(chunk.choices[0]?.delta);

        if (llmConfig?.reasoning.isSupported) {
          const reasoning = chunk.choices[0]?.delta?.[llmConfig.reasoning.responseField];
          // if (reasoning) process.stdout.write(reasoning);
          // if (reasoning) yield `REASONING: ${reasoning}\n\n`;
        }

        const content = chunk.choices?.[0]?.delta?.content;
        // if (content) process.stdout.write(content);
        // if (content) yield `CONTENT: ${content}\n\n`;
      }
    else {
      const completionContent = chatCompletion.choices[0]?.message?.content ?? "";
      console.log("completion content", completionContent);
      // yield `CONTENT: ${completionContent}\n\n`;
    }
  } catch (err: any) {
    console.log("errror at hf", err);
    throw new Error(`HF generation failed: ${err.message}`, { cause: err });
  }
}

hf1();

//  BadRequestError: 400 The requested model 'test' does not exist. // for invalid model
// APIConnectionError: Connection error // for invalid base url
// AuthenticationError: 401 "Invalid username or password." // for invalid api key
// BadRequestError: 400 Request body field 'messages' is of type 'string', expected 'http.ChatCompletionMessage' // for invalid messages format
// Note: If you encounter out-of-memory (OOM) issues, consider reducing the context length to a shorter value, such as 32,768.
// APIError hf: 402 "You have depleted your monthly included credits. Purchase pre-paid credits to continue using Inference Providers. Alternatively, subscribe to PRO to get 20x more included usage."
