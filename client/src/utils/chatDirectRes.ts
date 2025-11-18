import axios from "axios";

type Persona = "isDebatable" | "titleGenerator";
export type Models = "qwen/qwen3-coder-480b-a35b-instruct" | "google/gemma-3-1b-it" | "google/gemma-3-27b-it" | "meta/llama-3.3-70b-instruct";

type thinkingModels = "openai/gpt-oss-20b" | "openai/gpt-oss-120b" | "qwen/qwen3-next-80b-a3b-thinking";

const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export async function chatDirectRes(userInput: string, persona: Persona, lllmModel: Models): Promise<string> {
    try {
        const response = await axios.post(`${API_URL}/aichats/aichat-res-direct`, {
            question: userInput,
            model: lllmModel,
            history: [],
            persona
        });
        console.log("Response from chatDirectRes:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error in chatDirectRes:", error);
        throw error;
    }
}