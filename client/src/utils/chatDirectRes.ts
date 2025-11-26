// import axios from "axios";
import type { Models } from "../types";

type Persona = "isDebatable" | "titleGenerator";


const API_URL = import.meta.env.VITE_BACKEND_URL

// export async function chatDirectRes(userInput: string, persona: Persona, llmModel: Models): Promise<string> {
//     try {
//         const response = await axios.post(`${API_URL}/aichats/aichat-res-direct`, {
//             question: userInput,
//             model: llmModel,
//             history: [],
//             persona
//         });
//         console.log("Response from chatDirectRes:", response.data);
//         return response.data;
//     } catch (error) {
//         if (axios.isAxiosError(error)) {
//             console.error("Axios error in chatDirectRes:", error.response?.data || error.message);
//             throw new Error(error.response?.data?.detail || error.message);
//         } else if (error instanceof Error) {
//             console.error("Error instance in chatDirectRes:", error.message);
//         } else {
//             console.error("Unexpected error in chatDirectRes:", error);
//         }
//         // console.error("Error in chatDirectRes:", error);
//         throw error;
//     }
// }


export async function chatDirectRes(userInput: string, persona: Persona, llmModel: Models): Promise<string> {
    try {
        const response = await fetch(`${API_URL}/aichats/aichat-res-direct`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                question: userInput,
                model: llmModel,
                history: [],
                persona
            })

        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            const message = errorData?.detail || errorData?.error || `HTTP ${response.status}`;
            throw new Error(message);
        }

        const res = await response.json();
        console.log("Response from chatDirectRes:", res);
        return res.data;
    } catch (error) {
        if (error instanceof Error) {
            console.error("Error in chatDirectRes:", error);
            throw new Error("Error in ChatDirectRes: " + error.message);
        }
        // Non-Error type (rare)
        console.error("Unexpected error in chatDirectRes:", error);
        throw new Error("Unknown error in ChatDirectRes");
    }
}