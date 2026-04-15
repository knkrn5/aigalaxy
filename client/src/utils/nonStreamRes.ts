// import axios from "axios";
import axios from "axios";
import type { Models } from "../types";
import { globalAxios } from "../api/axios";

type Persona = "isDebatable" | "titleGenerator";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

function parseBoolean(booleanStr: string): boolean {
  if (booleanStr === "true") return true;
  if (booleanStr === "false") return false;
  throw new Error("Invalid boolean string");
}

export async function nonStreamRes(userInput: string, persona: Persona, llm: string): Promise<string> {
  try {
    const response = await globalAxios.post("/ai/askai", {
      topic: userInput,
      llm: llm,
      // history: [],
      persona,
      stream: false,
      // files: [],
    });

    const data = response.data.replace(/^CONTENT: /, "");
    // const parsedBoolean = parseBoolean(data);

    console.log("nonStreamRes  res", data);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Axios error in nonStreamRes:", error.response?.data || error.message);
      throw new Error(error.response?.data || error.message);
    } else if (error instanceof Error) {
      console.error("Error instance in nonStreamRes:", error.message);
    } else {
      console.error("Unexpected error in nonStreamRes:", error);
    }
    // console.error("Error in nonStreamRes:", error);
    throw error;
  }
}

// export async function chatDirectRes(userInput: string, persona: Persona, llmModel: Models): Promise<string> {
//     try {
//         const response = await fetch(`${SERVER_URL}/aichats/aichat-res-direct`, {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify({
//                 question: userInput,
//                 model: llmModel,
//                 history: [],
//                 persona
//             })

//         });

//         if (!response.ok) {
//             const errorData = await response.json().catch(() => null);
//             const message = errorData?.detail || errorData?.error || `HTTP ${response.status}`;
//             throw new Error(message);
//         }

//         const res = await response.json();
//         console.log("Response from chatDirectRes:", res);
//         return res.data;
//     } catch (error) {
//         if (error instanceof Error) {
//             console.error("Error in chatDirectRes:", error);
//             throw new Error("Error in ChatDirectRes: " + error.message);
//         }
//         // Non-Error type (rare)
//         console.error("Unexpected error in chatDirectRes:", error);
//         throw new Error("Unknown error in ChatDirectRes");
//     }
// }
