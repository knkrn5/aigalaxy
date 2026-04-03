import 'openai';

// declare module 'openai/resources/chat/completions.mjs' {
//   interface ChatCompletionCreateParamsBase {
//     reasoning_budget?: number;
//     chat_template_kwargs?: Record<string, unknown>;
//   }

//   // namespace ChatCompletionChunk {
//   //   interface Delta {
//   //     reasoning_content?: string;
//   //   }
//   // }
// }

declare module 'openai/resources/chat/completions' {
  interface ChatCompletionCreateParamsBase {
    reasoning_budget?: number;
    chat_template_kwargs?: Record<string, unknown>;
  }

  namespace ChatCompletionChunk {
    namespace Choice {
      interface Delta {
        reasoning_content?: string;
        reasoning?: string;
        // role: "karan" | "user" | "assistant";
      }
    }
  }
}

// "Declaration Merging"
