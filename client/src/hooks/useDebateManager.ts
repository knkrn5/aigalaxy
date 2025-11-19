import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import type { Message } from "../types";
import { useDebateTitle } from "./useDebateTitle";
import { useDebateRounds } from "./useDebateRounds";
import { useAppSelector } from "../stores/hook";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export function useDebateManager(debateId: string) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProResponding, setIsProResponding] = useState<boolean>(false);
  const [isConResponding, setIsConResponding] = useState<boolean>(false);
  const [currentProMsg, setCurrentProMsg] = useState<string>("");
  const [currentConMsg, setCurrentConMsg] = useState<string>("");

  const { maxRounds, proDebaterModel, conDebaterModel } = useAppSelector(
    (state) => state.debate
  );

  const { debateTitle, setDebateTitle, validateAndSetTitle } = useDebateTitle(debateId);

  const { runDebateRounds, stopStreaming } = useDebateRounds({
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
  });

  const handleGetAIResponse = async (userInput: string) => {
    try {
      const title = await validateAndSetTitle(userInput);
      if (!title || !title.trim() || title === "Untitled") {
        return;
      }

      navigate(`/ai-debate/${debateId}`);

      await runDebateRounds(title, messages);
    } catch (error) {
      console.error("Error in debate flow:", error);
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
    }),
    [messages, isProResponding, isConResponding, currentProMsg, currentConMsg, setDebateTitle]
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
  };
}

