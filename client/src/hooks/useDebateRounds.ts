import { useRef } from "react";
import { proDebater } from "../utils/proDebater";
import { conDebater } from "../utils/conDebater";
import type { Models, Message, CurrentMsgState, RoundType } from "../types";
import toast from "react-hot-toast";
import { createMessage } from "../utils/messageBuilder";
import { saveDebateMsgs } from "../utils/saveDebateInDb";
import { debater } from "../utils/debater";
import { useAppDispatch, useAppSelector } from "../stores/hook";
import { setNextPersona } from "../stores/slices/debateSlice";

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
  // const nextPersonaRef = useRef<"proDebater" | "conDebater">("proDebater");
  const { nextPersona } = useAppSelector((state) => state.debate);
  const dispatch = useAppDispatch();

  const runDebateRounds = async ({
    debateTitle,
    initialMessages,
    userInput,
    roundType,
  }: {
    debateTitle: string;
    initialMessages: Message[];
    userInput: string;
    roundType: RoundType;
  }): Promise<void> => {
    const controller = new AbortController();
    abortControllerRef.current = controller;

    let latestMessages = [...initialMessages];
    let currentPersona = nextPersona;

    try {
      if (roundType === "withUser" && userInput.trim()) {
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

      if (roundType === "withUser") {
        // if (nextPersona === "proDebater") {
        //   await proDebater({
        //     SERVER_URL,
        //     proDebaterModel,
        //     debateId,
        //     debateTitle,
        //     debateHistory: latestMessages,
        //     setMessages,
        //     setIsProResponding,
        //     setCurrentProMsg,
        //     abortControllerRef,
        //   });

        //   nextPersona = "conDebater";
        //   return;
        // }

        // if (nextPersona === "conDebater") {
        //   await conDebater({
        //     SERVER_URL,
        //     conDebaterModel,
        //     debateId,
        //     debateTitle,
        //     debateHistory: latestMessages,
        //     setMessages,
        //     setIsConResponding,
        //     setCurrentConMsg,
        //     abortControllerRef,
        //   });
        //   nextPersona = "proDebater";
        //   return;
        // }

        await debater({
          SERVER_URL,
          llm: currentPersona === "proDebater" ? proDebaterModel : conDebaterModel,
          debateId,
          debateTitle,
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

      if (roundType === "oneByOne") {
        /* if (nextPersona === "proDebater") {
          await proDebater({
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
          nextPersona = "conDebater";
          return;
        }

        await conDebater({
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
        nextPersona = "proDebater";
        return; */

        await debater({
          SERVER_URL,
          llm: currentPersona === "proDebater" ? proDebaterModel : conDebaterModel,
          debateId,
          debateTitle,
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
        // Check if aborted before starting each round
        if (controller.signal.aborted) {
          console.log("Debate rounds aborted by user");
          break;
        }

        // const proResponse = await proDebater({
        //   SERVER_URL,
        //   proDebaterModel,
        //   debateId,
        //   debateTitle,
        //   debateHistory: latestMessages,
        //   setMessages,
        //   setIsProResponding,
        //   setCurrentProMsg,
        //   abortControllerRef,
        // });

        // // Check if aborted after pro debater
        // if (controller.signal.aborted) {
        //   break;
        // }
        // latestMessages = proResponse;

        // const conResponse = await conDebater({
        //   SERVER_URL,
        //   conDebaterModel,
        //   debateId,
        //   debateTitle,
        //   debateHistory: latestMessages,
        //   setMessages,
        //   setIsConResponding,
        //   setCurrentConMsg,
        //   abortControllerRef,
        // });

        // if (controller.signal.aborted) {
        //   break;
        // }
        // latestMessages = conResponse;

        const DebaterResponse = await debater({
          SERVER_URL,
          llm: currentPersona === "proDebater" ? proDebaterModel : conDebaterModel,
          debateId,
          debateTitle,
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
