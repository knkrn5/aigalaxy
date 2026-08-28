import type { Dispatch, RefObject, SetStateAction } from "react";
import { saveMessages } from "../../utils/indexedDb";
import { readStream } from "./streamReader";
import { createMessage } from "../../utils/messageBuilder";
import type { allModels, Message, CurrentMsgState } from "../../types";
import { saveDebateMsgs } from "../saveDebateInDb";
import { deviceFp } from "../../utils/deviceFpManager";


export type Persona = "proDebater" | "conDebater";

interface DebaterProps {
  SERVER_URL: string;
  llm: allModels;
  debateHistory: Message[];
  debateId: string;
  debateTitle: string;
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
    // await saveMessages(debateId, newMessage);
    await saveDebateMsgs(debateId, newMessage);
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

    function resAccumulator(chunk: { type: "reasoning" | "content"; value: string }) {
      // if (chunk.type === "reasoning") {
      //   fullMsg.reasoning += chunk.value;
      //   setCurrentMsg((prev) => ({ ...prev, ...fullMsg }));
      // } else if (chunk.type === "content") {
      //   fullMsg.content += chunk.value;
      //   setCurrentMsg((prev) => ({ ...prev, ...fullMsg }));
      // }

      fullMsg[chunk.type] += chunk.value;

      setCurrentMsg((prev) => ({
        ...prev,
        ...fullMsg,
      }));
    }

    await readStream({
      // reader,
      // decoder,
      res: response,
      controller,
      onChunk: resAccumulator,
      // setIsLoading: setIsResponding,
    });

    if (fullMsg.content.trim() && !controller.signal.aborted) {
      // const newMessage = createMessage(role, llm, { reasoning: fullMsg.reasoning, content: fullMsg.content });
      // baseHistory = [...baseHistory, newMessage];
      // setMessages((prev) => [...prev, newMessage]);
      // await saveMessages(debateId, newMessage);
      // await saveDebateMsgs(debateId, newMessage);
      await saveAndUpdateMessage(fullMsg);
    }

    return baseHistory;
  } catch (error: unknown) {
    const err = error as Error;
    // console.log("Error in debater:", err.name, err.message);

    if (err.name === "AbortError") {
      console.log(`Fetch aborted in ${persona} response`);

      if (fullMsg.content.trim()) {
        // const newMessage = createMessage(role, llm, { reasoning: fullMsg.reasoning, content: fullMsg.content });
        // baseHistory = [...baseHistory, newMessage];
        // setMessages((prev) => [...prev, newMessage]);
        // await saveMessages(debateId, newMessage);
        // await saveDebateMsgs(debateId, newMessage);
        const messages = await saveAndUpdateMessage(fullMsg);
        return messages;
      } else {
        // const newMessage = createMessage(role, llm, { reasoning: "", content: "Stream Aborted by User" });
        // baseHistory = [...baseHistory, newMessage];
        // setMessages((prev) => [...prev, newMessage]);
        // await saveMessages(debateId, newMessage);
        // await saveDebateMsgs(debateId, newMessage);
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
