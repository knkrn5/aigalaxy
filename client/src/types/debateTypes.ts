export interface CurrentMsgState {
    reasoning: string;
    content: string;
}

export interface Message {
    id: string;
    role: "user" | "assistant";
    name: string;
    fullMsg: CurrentMsgState;
    timestamp: Date;
}


export type Models =
  | "google/gemma-3n-e4b-it"
  | "google/gemma-4-31b-it"
  | "mistralai/mistral-small-4-119b-2603"
  | "z-ai/glm5"
  | "deepseek-ai/deepseek-v3.1"
  | "meta/llama-3.3-70b-instruct"
  | "meta/llama-4-maverick-17b-128e-instruct"
  | "nvidia/nemotron-nano-12b-v2-vl"
  | "qwen/qwen3.5-122b-a10b"
  | "moonshotai/Kimi-K2.5:fastest"
  | "openai/gpt-oss-120b:fastest"
  | "Qwen/Qwen2.5-Coder-32B-Instruct"
  | "google/gemma-3-12b-it:free"
  | "stepfun/step-3.5-flash:free"
  | "openai/gpt-oss-20b:free"
  | "arcee-ai/trinity-mini:free"
  | "cognitivecomputations/dolphin-mistral-24b-venice-edition:free"
  | "nousresearch/hermes-3-llama-3.1-405b:free"
  | "qwen/qwen2.5-coder-32b-instruct"
  | "qwen/qwen3-coder-480b-a35b-instruct"
  | "moonshotai/kimi-k2-instruct-0905"
  | "bytedance/seed-oss-36b-instruct"
  | "meta/llama3-70b-instruct"
  | "microsoft/phi-4-mini-instruct"
  | "openai/o3"
  | "openai/o4-mini";

type thinkingModels =
  | "openai/gpt-oss-20b:free"
  | "openai/gpt-oss-120b:fastest"
  | "qwen/qwen3-next-80b-a3b-thinking";

export type allModels = Models | thinkingModels;


export type RoundModeType = "oneByOne" | "inRound" | "withUser";