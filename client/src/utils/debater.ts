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
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    const decoder = new TextDecoder("utf-8");

    if (!reader) {
      setIsResponding(false);
      setCurrentMsg("");
      return baseHistory;
    }

    fullResponse = await readStream({
      reader,
      decoder,
      controller,
      onChunk: () => { },
      setIsLoading: setIsResponding,
      setCurrentMessage: setCurrentMsg,
    });

    // Check if stream was aborted
    const wasAborted = controller.signal.aborted;

    // Save message if we have content (whether aborted or not)
    if (fullResponse.trim()) {
      const role = persona === "proDebater" ? "user" : "assistant";
      const newMessage = createMessage(fullResponse, role);
      baseHistory = [...baseHistory, newMessage];
      setMessages((prev) => [...prev, newMessage]);
      await saveMessages(debateId, newMessage);
      console.log(
        `Message saved (aborted: ${wasAborted}):`,
        abortControllerRef.current?.signal.reason,
        fullResponse.substring(0, 50) + "..."
      );
    }

    return baseHistory;
  } catch (error) {
    const err = error as Error;
    console.log("Error in debater:", err.name);

    if (err.name === "AbortError") {
      console.log(`Fetch aborted in ${persona} response`);

      // When aborted, readStream should have returned the accumulated response
      // The fullResponse should already contain the accumulated data from readStream
      if (fullResponse.trim()) {
        const role = persona === "proDebater" ? "user" : "assistant";
        const newMessage = createMessage(fullResponse, role);
        baseHistory = [...baseHistory, newMessage];
        setMessages((prev) => [...prev, newMessage]);
        await saveMessages(debateId, newMessage);
        console.log(
          "Aborted message saved:",
          fullResponse.substring(0, 50) + "..."
        );
      } else {
        // If fullResponse is empty, the stream was aborted before any data arrived
        console.warn("No accumulated response found when stream was aborted");
      }
    } else {
      console.error("Error fetching AI response:", err);
    }

    return baseHistory;
  } finally {
    setIsResponding(false);
    // Clear the current message after we've saved it (or if there's nothing to save)
    setCurrentMsg("");
    // abortControllerRef.current = null;
  }
}
