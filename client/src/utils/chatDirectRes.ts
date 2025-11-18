import axios from "axios";
import type { Models } from "../types";

type Persona = "isDebatable" | "titleGenerator";


const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export async function chatDirectRes(userInput: string, persona: Persona, llmModel: Models): Promise<string> {
    try {
        const response = await axios.post(`${API_URL}/aichats/aichat-res-direct`, {
            question: userInput,
            model: llmModel,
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