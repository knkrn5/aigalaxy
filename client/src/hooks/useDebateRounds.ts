import { useRef } from "react";
import type { Message } from "../types";
import { proDebater } from "../utils/proDebater";
import { conDebater } from "../utils/conDebater";
import type { Models } from "../types";

interface UseDebateRoundsOptions {
  API_URL: string;
  proDebaterModel: Models;
  conDebaterModel: Models;
  debateId: string;
  maxRounds: number;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setIsProResponding: React.Dispatch<React.SetStateAction<boolean>>;
  setIsConResponding: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentProMsg: React.Dispatch<React.SetStateAction<string>>;
  setCurrentConMsg: React.Dispatch<React.SetStateAction<string>>;
}

export function useDebateRounds({
  API_URL,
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

  const runDebateRounds = async (
    debateTitle: string,
    initialMessages: Message[]
  ): Promise<void> => {
    let latestMessages = initialMessages;

    for (let i = 0; i < maxRounds; i++) {
      const proResponse = await proDebater({
        API_URL,
        proDebaterModel,
        debateId,
        debateTitle,
        debateHistory: latestMessages,
        setMessages,
        setIsProResponding,
        setCurrentProMsg,
        abortControllerRef,
      });

      if (!proResponse) break;
      latestMessages = proResponse;

      const conResponse = await conDebater({
        API_URL,
        conDebaterModel,
        debateId,
        debateTitle,
        debateHistory: latestMessages,
        setMessages,
        setIsConResponding,
        setCurrentConMsg,
        abortControllerRef,
      });

      if (!conResponse) break;
      latestMessages = conResponse;
    }
  };

  const stopStreaming = () => {
    console.log("Stopping stream...");
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setIsProResponding(false);
    setIsConResponding(false);
    setCurrentProMsg("");
    setCurrentConMsg("");
    abortControllerRef.current = null;
  };

  return { runDebateRounds, stopStreaming, abortControllerRef };
}

