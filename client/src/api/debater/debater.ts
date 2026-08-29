import type { Dispatch, RefObject, SetStateAction } from "react";
// import { saveMessages } from "../../utils/indexedDb";
import { readStream } from "./streamReader";
import { createMessage } from "../../utils/messageBuilder";
import type { allModels, Message, CurrentMsgState, AiDebateContextType } from "../../types";
// import { saveDebateMsgs } from "../saveDebateInDb";
import { deviceFp } from "../../utils/deviceFpManager";

export type Persona = "proDebater" | "conDebater";

interface DebaterProps {
  SERVER_URL: string;
  llm: allModels;
  debateHistory: Message[];
  debateId: string;
  debateTitle: string;
  setDebateTitle: AiDebateContextType["setDebateTitle"];
  persona: Persona;
  setIsResponding: Dispatch<SetStateAction<boolean>>;
  setCurrentMsg: Dispatch<SetStateAction<CurrentMsgState>>;
  setMessages: Dispatch<SetStateAction<Message[]>>;
  abortControllerRef: RefObject<AbortController | null>;
}

export async function debater({
  SERVER_URL,
  llm,
  debateHistory,
  debateId,
  debateTitle,
  setDebateTitle,
  persona,
  setIsResponding,
  setCurrentMsg,
  setMessages,
  abortControllerRef,
}: DebaterProps): Promise<Message[]> {
  setIsResponding(true);

  let baseHistory: Message[] = [...debateHistory];

  // abortControllerRef.current ??= new AbortController();
  const controller = abortControllerRef.current;
  if (!controller) {
    throw new Error("AbortController not initialized");
  }

  const fullMsg: CurrentMsgState = { reasoning: "", content: "" };
  const role = persona === "proDebater" ? "user" : "assistant";

  console.log("current persona", persona);

  // Helper to save message and update state
  const saveAndUpdateMessage = async (content: CurrentMsgState): Promise<Message[]> => {
    const newMessage = createMessage(role, llm, content);
    baseHistory = [...baseHistory, newMessage];
    setMessages((prev) => [...prev, newMessage]);
    return baseHistory;
  };

  try {
    const response = await fetch(`${SERVER_URL}/ai/askai`, {
      credentials: "include",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-device-fp": deviceFp ?? "",
      },
      body: JSON.stringify({
        topic: debateTitle,
        llm: llm,
        debateId,
        history: debateHistory,
        persona,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      console.log("token expired for debater", response.headers?.get("x-token-expired"));

      // const errrorData = await response.json().catch(() => null);
      const errRes = await response.json();
      throw new Error(errRes);
    }

    // console.dir(response.body);
    // const reader = response.body?.getReader();

    // const decoder = new TextDecoder("utf-8");

    // if (!reader) {
    //   setIsResponding(false);
    //   setCurrentMsg("");
    //   return baseHistory;
    // }

    function resAccumulator(chunk: { type: "reasoning" | "content" | "title"; value: string }) {
      if (chunk.type === "title") {
        setDebateTitle(chunk.value);
        return;
      }

      fullMsg[chunk.type] += chunk.value;

      setCurrentMsg((prev) => ({
        ...prev,
        ...fullMsg,
      }));
    }

    await readStream({
      res: response,
      controller,
      onChunk: resAccumulator,
      // setIsLoading: setIsResponding,
    });

    if (fullMsg.content.trim() && !controller.signal.aborted) {
      await saveAndUpdateMessage(fullMsg);
    }

    return baseHistory;
  } catch (error: unknown) {
    const err = error as Error;
    // console.log("Error in debater:", err.name, err.message);

    if (err.name === "AbortError") {
      console.log(`Fetch aborted in ${persona} response`);

      if (fullMsg.content.trim()) {
        const messages = await saveAndUpdateMessage(fullMsg);
        return messages;
      } else {
        const messages = await saveAndUpdateMessage({ reasoning: "", content: "Stream Aborted by User" });
        return messages;
      }
    }

    throw err;
  } finally {
    setIsResponding(false);
    setCurrentMsg({ reasoning: "", content: "" });
  }
}
