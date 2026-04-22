import { useState, useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import type { Message, CurrentMsgState } from "../types";
import { useDebateTitle } from "./useDebateTitle";
import { useDebateRounds } from "./useDebateRounds";
import { useAppSelector } from "../stores/storeHook";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export function useDebateManager(debateId: string) {
  const navigate = useNavigate();
  const location = useLocation();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProResponding, setIsProResponding] = useState<boolean>(false);
  const [isConResponding, setIsConResponding] = useState<boolean>(false);
  const [currentProMsg, setCurrentProMsg] = useState<CurrentMsgState>({
    reasoning: "",
    content: "",
  });
  const [currentConMsg, setCurrentConMsg] = useState<CurrentMsgState>({
    reasoning: "",
    content: "",
  });

  const homeContainerRef = useRef<HTMLDivElement>(null);

  const { maxRounds, proDebaterModel, conDebaterModel, roundMode } = useAppSelector((state) => state.debate);
  const { debateTitle, setDebateTitle, validateAndSetTitle } = useDebateTitle(debateId);
  const { runDebateRounds, stopStreaming } = useDebateRounds({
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
  });

  const handleGetAIResponse = async (userInput: string) => {
    try {
      const trimmedInput = userInput.trim();
      if (roundMode === "withUser" && !trimmedInput) {
        return;
      }

      const titleSeed = trimmedInput || debateTitle;
      const title = await validateAndSetTitle(titleSeed);
      if (!title?.trim() || title === "Untitled") {
        return;
      }

      const targetPath = `/ai-debate/${debateId}`;
      if (location.pathname !== targetPath) {
        navigate(targetPath);
      }

      await runDebateRounds({
        debateTitle: title,
        initialMessages: messages,
        userInput: trimmedInput,
        roundMode,
      });
    } catch (error) {
      console.error("Error in debate manager:", error);
    }
  };

  const contextValue = useMemo(
    () => ({
      messages,
      isProResponding,
      isConResponding,
      currentProMsg,
      currentConMsg,
      setMessages,
      setDebateTitle,
      homeContainerRef,
    }),
    [messages, isProResponding, isConResponding, currentProMsg, currentConMsg, setDebateTitle],
  );

  return {
    messages,
    isProResponding,
    isConResponding,
    currentProMsg,
    currentConMsg,
    debateTitle,
    setMessages,
    setDebateTitle,
    handleGetAIResponse,
    stopStreaming,
    contextValue,
    homeContainerRef,
  };
}
