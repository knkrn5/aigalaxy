import type { Dispatch, RefObject, SetStateAction } from "react";
import { saveMessages } from "./indexedDb";
import { readStream } from "./streamReader";
import { createMessage } from "./messageBuilder";
import type { Models, Message } from "../types";

export type Persona = "proDebater" | "conDebater";

interface DebaterProps {
  API_URL: string;
  model: Models;
  debateHistory: Message[];
  debateId: string;
  debateTitle: string;
  persona: Persona;
  setIsResponding: Dispatch<SetStateAction<boolean>>;
  setCurrentMsg: Dispatch<SetStateAction<string>>;
  setMessages: Dispatch<SetStateAction<Message[]>>;
  abortControllerRef: RefObject<AbortController | null>;
}

export async function debater({
  API_URL,
  model,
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

  let fullResponse = "";
  const role = persona === "proDebater" ? "user" : "assistant";

  // Helper to save message and update state
  /* const saveAndUpdateMessage = async (content: string): Promise<Message[]> => {
    const newMessage = createMessage(role, model, content);
    baseHistory = [...baseHistory, newMessage];
    setMessages((prev) => [...prev, newMessage]);
    await saveMessages(debateId, newMessage);
    return baseHistory;
  }; */

  try {
    const response = await fetch(`${API_URL}/aichats/aidebate-res-manu`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        topic: debateTitle,
        model,
        chat_history: debateHistory,
        persona,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errrorData = await response.json().catch(() => null);
      throw new Error(`HTTP error! status: ${response.status}: ${errrorData?.detail}`);
    }


    const reader = response.body?.getReader();
    const decoder = new TextDecoder("utf-8");

    if (!reader) {
      setIsResponding(false);
      setCurrentMsg("");
      return baseHistory;
    }

    function resAccumulator(chunk: string) {
      fullResponse += chunk;
      setCurrentMsg(fullResponse);
    }

    await readStream({
      reader,
      decoder,
      controller,
      onChunk: resAccumulator,
      setIsLoading: setIsResponding,
    });


    if (fullResponse.trim() && !controller.signal.aborted) {
      const newMessage = createMessage(role, model, fullResponse);
      baseHistory = [...baseHistory, newMessage];
      setMessages((prev) => [...prev, newMessage]);
      await saveMessages(debateId, newMessage);
    }

    return baseHistory;
  } catch (error: unknown) {
    const err = error as Error;
    console.log("Error in debater:", err.name, err.message);

    if (err.name === "AbortError") {
      console.log(`Fetch aborted in ${persona} response`);

      if (fullResponse.trim()) {
        const newMessage = createMessage(role, model, fullResponse);
        baseHistory = [...baseHistory, newMessage];
        setMessages((prev) => [...prev, newMessage]);
        await saveMessages(debateId, newMessage);

        return baseHistory;
      } else {
        const newMessage = createMessage(role, model, "Stream Aborted by User");
        // baseHistory = [...baseHistory, newMessage];
        setMessages((prev) => [...prev, newMessage]);
        await saveMessages(debateId, newMessage);

      }
    }

    throw err;

  } finally {
    setIsResponding(false);
    setCurrentMsg("");
  }
}
