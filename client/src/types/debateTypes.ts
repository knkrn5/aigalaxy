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


export type Models = "qwen/qwen3-coder-480b-a35b-instruct" | "google/gemma-3-1b-it" | "google/gemma-3-27b-it" | "meta/llama-3.3-70b-instruct";
type thinkingModels = "openai/gpt-oss-20b" | "openai/gpt-oss-120b" | "qwen/qwen3-next-80b-a3b-thinking";
export type allModels = Models | thinkingModels;


export type RoundModeType = "oneByOne" | "inRound" | "withUser";