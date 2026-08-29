import { useState, useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import type { Message, CurrentMsgState } from "../types";
import { useDebateTitle } from "./useDebateTitle";
import { useDebateRounds } from "./useDebateRounds";
import { useAppSelector } from "../stores/storeHook";
import { useDataFetchBeforeNAfterEveryRes } from "./useDataFetchBeforeNAfterEveryRes";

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
  const { debateTitle, setDebateTitle, validateDebateTopic } = useDebateTitle(debateId);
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

  //testing this ==============
  useDataFetchBeforeNAfterEveryRes({ isProResponding, isConResponding, debateTitle, setDebateTitle, messages, debateId });

  const handleGetAIResponse = async (userInput: string) => {
    try {
      const trimmedUserInput = userInput.trim();
      if (roundMode === "withUser" && !trimmedUserInput) {
        return;
      }

      // const titleSeed = trimmedInput || debateTitle;
      const titleSeed = debateTitle || trimmedUserInput;
      if (!debateTitle) {
        const isTopicDebatable = await validateDebateTopic(trimmedUserInput);
        if (!isTopicDebatable) return;
        /* if (!title?.trim() || title === "Untitled") {
        return;
      } */
      }

      const targetPath = `/ai-debate/${debateId}`;
      if (location.pathname !== targetPath) {
        navigate(targetPath);
      }

      console.log("sending debatetile", titleSeed);

      await runDebateRounds({
        debateTitle: titleSeed,
        setDebateTitle,
        initialMessages: messages,
        userInput: trimmedUserInput,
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
      debateTitle,
      setDebateTitle,
      homeContainerRef,
    }),
    [messages, isProResponding, isConResponding, currentProMsg, currentConMsg, debateTitle, setDebateTitle],
  );

  return {
    setDebateTitle,
    handleGetAIResponse,
    stopStreaming,
    contextValue,
    homeContainerRef,
  };
}
