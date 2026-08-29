import { useRef } from "react";
import type { allModels, Message, CurrentMsgState, RoundModeType, AiDebateContextType } from "../types";
import toast from "react-hot-toast";
import { createMessage } from "../utils/messageBuilder";
import { debater } from "../api/debater/debater";
import { useAppDispatch, useAppSelector } from "../stores/storeHook";
import { setNextPersona } from "../stores/slices/debateSlice";
import { saveDebateMsgs } from "../api/debateDataInDb";

interface UseDebateRoundsOptions {
  SERVER_URL: string;
  proDebaterModel: allModels;
  conDebaterModel: allModels;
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
  const { nextPersona } = useAppSelector((state) => state.debate);
  const dispatch = useAppDispatch();

  const runDebateRounds = async ({
    debateTitle,
    setDebateTitle,
    initialMessages,
    userInput,
    roundMode,
  }: {
    debateTitle: string;
    setDebateTitle: AiDebateContextType["setDebateTitle"];
    initialMessages: Message[];
    userInput: string;
    roundMode: RoundModeType;
  }): Promise<void> => {
    const controller = new AbortController();
    abortControllerRef.current = controller;

    let latestMessages = [...initialMessages];
    let currentPersona = nextPersona;

    try {
      if (roundMode === "withUser" && userInput.trim()) {
        const role = currentPersona === "proDebater" ? "user" : "assistant";

        const userMessage = createMessage(role, "You", {
          reasoning: "",
          content: userInput.trim(),
        });

        latestMessages = [...latestMessages, userMessage];

        currentPersona = currentPersona === "proDebater" ? "conDebater" : "proDebater";
        dispatch(setNextPersona(currentPersona));
        setMessages((prev) => [...prev, userMessage]);
        await saveDebateMsgs(debateId, userMessage);
      }

      if (roundMode === "withUser") {
        await debater({
          SERVER_URL,
          llm: currentPersona === "proDebater" ? proDebaterModel : conDebaterModel,
          debateId,
          debateTitle,
          setDebateTitle,
          debateHistory: latestMessages,
          setMessages,
          persona: currentPersona,
          setIsResponding: currentPersona === "proDebater" ? setIsProResponding : setIsConResponding,
          setCurrentMsg: currentPersona === "proDebater" ? setCurrentProMsg : setCurrentConMsg,
          abortControllerRef,
        });

        currentPersona = currentPersona === "proDebater" ? "conDebater" : "proDebater";
        dispatch(setNextPersona(currentPersona));
        return;
      }

      if (roundMode === "oneByOne") {
        await debater({
          SERVER_URL,
          llm: currentPersona === "proDebater" ? proDebaterModel : conDebaterModel,
          debateId,
          debateTitle,
          setDebateTitle,
          debateHistory: latestMessages,
          setMessages,
          persona: currentPersona,
          setIsResponding: currentPersona === "proDebater" ? setIsProResponding : setIsConResponding,
          setCurrentMsg: currentPersona === "proDebater" ? setCurrentProMsg : setCurrentConMsg,
          abortControllerRef,
        });

        currentPersona = currentPersona === "proDebater" ? "conDebater" : "proDebater";
        dispatch(setNextPersona(currentPersona));
        return;
      }

      const totalRounds = maxRounds * 2;
      for (let i = 0; i < totalRounds; i++) {
        // Checking if aborted before starting each round
        if (controller.signal.aborted) {
          console.log("Debate rounds aborted by user");
          break;
        }

        const DebaterResponse = await debater({
          SERVER_URL,
          llm: currentPersona === "proDebater" ? proDebaterModel : conDebaterModel,
          debateId,
          debateTitle,
          setDebateTitle,
          debateHistory: latestMessages,
          setMessages,
          persona: currentPersona,
          setIsResponding: currentPersona === "proDebater" ? setIsProResponding : setIsConResponding,
          setCurrentMsg: currentPersona === "proDebater" ? setCurrentProMsg : setCurrentConMsg,
          abortControllerRef,
        });

        latestMessages = DebaterResponse;
        currentPersona = currentPersona === "proDebater" ? "conDebater" : "proDebater";
        dispatch(setNextPersona(currentPersona));

        // Check if aborted after pro debater
        if (controller.signal.aborted) {
          break;
        }
      }
    } catch (error: unknown) {
      const err =
        error instanceof Error
          ? error.message
          : typeof error === "string"
            ? error
            : "Unexpected error occurred in Debate Rounds";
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
    }
    setIsProResponding(false);
    setIsConResponding(false);
    setCurrentProMsg({ reasoning: "", content: "" });
    setCurrentConMsg({ reasoning: "", content: "" });
  };

  return { runDebateRounds, stopStreaming, abortControllerRef };
}
