// import axios from "axios";
import axios from "axios";
import { globalAxios } from "./axiosInterceptor";


type Persona = "isDebatable" | "titleGenerator" | "checkDebateTitle";

/* function parseBoolean(booleanStr: string): boolean {
  if (booleanStr === "true") return true;
  if (booleanStr === "false") return false;
  throw new Error("Invalid boolean string");
} */

export async function nonStreamRes(userInput: string, persona: Persona, llm: string, debateId: string): Promise<string> {
  try {
    const response = await globalAxios.post("/ai/askai", {
      topic: userInput,
      llm: llm,
      // history: [],
      persona,
      stream: false,
      // files: [],
      debateId
    });

    const data = response.data;
    // const parsedBoolean = parseBoolean(data);

    console.log("nonStreamRes res", data);

    return data.value.content;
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
