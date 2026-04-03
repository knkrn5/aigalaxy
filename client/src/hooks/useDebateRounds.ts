import { useRef } from "react";
import { proDebater } from "../utils/proDebater";
import { conDebater } from "../utils/conDebater";
import type { Models, Message, CurrentMsgState } from "../types";
import toast from "react-hot-toast";

interface UseDebateRoundsOptions {
  SERVER_URL: string;
  proDebaterModel: Models;
  conDebaterModel: Models;
  debateId: string;
  maxRounds: number;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setIsProResponding: React.Dispatch<React.SetStateAction<boolean>>;
  setIsConResponding: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentProMsg: React.Dispatch<React.SetStateAction<CurrentMsgState>>;
  setCurrentConMsg: React.Dispatch<React.SetStateAction<CurrentMsgState>>;
}

export function useDebateRounds({
  SERVER_URL,
  proDebaterModel,
  conDebaterModel,
  debateId,
  maxRounds,
  setMessages,
  setIsProResponding,
  setIsConResponding,
  setCurrentProMsg,
  setCurrentConMsg,
}: UseDebateRoundsOptions) {
  const abortControllerRef = useRef<AbortController | null>(null);

  const runDebateRounds = async (debateTitle: string, initialMessages: Message[]): Promise<void> => {
    const controller = new AbortController();
    abortControllerRef.current = controller;

    let latestMessages = initialMessages;

    try {
      for (let i = 0; i < maxRounds; i++) {
        // Check if aborted before starting each round
        if (controller.signal.aborted) {
          console.log("Debate rounds aborted by user");
          break;
        }

        const proResponse = await proDebater({
          SERVER_URL,
          proDebaterModel,
          debateId,
          debateTitle,
          debateHistory: latestMessages,
          setMessages,
          setIsProResponding,
          setCurrentProMsg,
          abortControllerRef,
        });

        // Check if aborted after pro debater
        if (controller.signal.aborted) {
          break;
        }
        latestMessages = proResponse;

        const conResponse = await conDebater({
          SERVER_URL,
          conDebaterModel,
          debateId,
          debateTitle,
          debateHistory: latestMessages,
          setMessages,
          setIsConResponding,
          setCurrentConMsg,
          abortControllerRef,
        });

        // Check if aborted after con debater
        if (controller.signal.aborted) {
          break;
        }
        latestMessages = conResponse;
      }
    } catch (error: unknown) {
      const err = error instanceof Error ? error.message : "Unexpected error occurred in Debate Rounds";
      toast.error(err);
      console.log("error in runDebateRounds", error);
    } finally {
      // Clean up the controller reference when done
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
    }
  };

  const stopStreaming = () => {
    console.log("Stopping stream...");
    if (abortControllerRef.current) {
      abortControllerRef.current.abort("User stopped streaming");
      // Don't set to null here - let runDebateRounds clean it up
      // This ensures the abort signal is preserved
    }
    setIsProResponding(false);
    setIsConResponding(false);
    setCurrentProMsg({ reasoning: "", content: "" });
    setCurrentConMsg({ reasoning: "", content: "" });
  };

  return { runDebateRounds, stopStreaming, abortControllerRef };
}
