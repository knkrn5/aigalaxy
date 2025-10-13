import { useEffect, useState, useRef, useMemo } from "react";
import TypingIndicator from "./TypingIndicator";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";
import StreamingResponse from "./StreamingResponse";
import { Outlet, useNavigate, useParams, useLocation } from "react-router";
import NewChat from "./newChat";
import DebatePage from "./DebatePage";
// import { useAiDebateStore } from "./aiDebateStore";
import { saveMessages, getMessages } from "../../utils/indexedDb";
// import type { MessageSchemaProps } from "../../utils/indexedDb";

import { AiDebateContext } from "./AiDebateContext";
import { chatDirectRes } from "../../utils/chatDirectRes";
import axios from "axios";
import { debateRequest, stopStreaming } from "../../utils/debateRequest";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export interface Message {
  id: string;
  role: "user" | "assistant";
  name?: string;
  content: string;
  timestamp: Date;
}

export default function AiDebatePage() {
  const navigate = useNavigate();

  let { debateId } = useParams<{ debateId: string }>();
  if (!debateId) {
    debateId = Math.random().toString(36).substring(2, 10);
  }

  // console.log(debateId);

  const [messages, setMessages] = useState<Message[]>([]);

  // const { messages, setMessages } = useAiDebateStore();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [currentAssistantMessage, setCurrentAssistantMessage] =
    useState<string>("");
  const [debateTitle, setDebateTitle] = useState<string>("Untitled");

  const abortControllerRef = useRef<AbortController | null>(null);

  // Function to stop streaming
  // const stopStreaming = async () => {
  //   console.log("Stopping stream...");

  //   // Cancel the fetch request
  //   if (abortControllerRef.current) {
  //     abortControllerRef.current.abort();
  //   }

  //   // Save current partial response as a message
  //   /* if (currentAssistantMessage.trim()) {
  //     const assistantMessage: Message = {
  //       id: (Date.now() + 1).toString(),
  //       role: "assistant",
  //       content: currentAssistantMessage.trim(),
  //       timestamp: new Date(),
  //     };

  //     setMessages((prev) => {
  //       const updated = [...prev, assistantMessage];
  //       void saveMessages(debateId, {
  //         messages: updated,
  //         debateTitle: debateTitle,
  //         chatId: debateId!,
  //       });
  //       return updated;
  //     });
  //   } */

  //   // Reset states
  //   setIsFetching(false);
  //   setCurrentAssistantMessage("");
  //   abortControllerRef.current = null;
  // };

  const handleGetAIResponse = async (userInput: string) => {
    try {
      if (!userInput.trim()) return;

      // Check if the input is debatable
      // const isDebateAble = await chatDirectRes(
      //   userInput,
      //   "isDebatable",
      //   "qwen/qwen3-coder-480b-a35b-instruct"
      // );
      // if (isDebateAble) {
      // const res = await chatDirectRes(
      //   userInput,
      //   "titleGenerator",
      //   "meta/llama-3.3-70b-instruct"
      // );
      // setDebateTitle(res);
      // } else {
      //   return;
      // }

      const res = await chatDirectRes(
        userInput,
        "titleGenerator",
        "meta/llama-3.3-70b-instruct"
      );
      setDebateTitle(res);

      navigate(`/ai-debate/${debateId}`);

      debateRequest({
        API_URL,
        userInput,
        debateId,
        debateTitle,
        messages,
        currentAssistantMessage,
        setMessages,
        setIsFetching,
        setCurrentAssistantMessage,
        abortControllerRef,
      });
    } catch (error) {
      console.error("Error checking if input is debatable:", error);
    }
  };

  const contextValue = useMemo(
    () => ({ messages, isFetching, currentAssistantMessage, setMessages, setDebateTitle }),
    [messages, isFetching, currentAssistantMessage]
  );

  return (
    <AiDebateContext.Provider value={contextValue}>
      <div className="border-5 border-red-600 h-full w-full  grid grid-rows-[1fr_auto]  ">
        {/* Chat Messages Area */}
        <div className="grid-rows-1 h-full overflow-y-auto p-2 sm:p-4 space-y-4">
          <Outlet />
        </div>

        {/* Input Area */}
        <ChatInput
          debateId={debateId}
          isFetching={isFetching}
          handleGetAIResponse={handleGetAIResponse}
          stopStreaming={() =>
            stopStreaming(
              abortControllerRef,
              setIsFetching,
              setCurrentAssistantMessage
            )
          }
          debateTitle={debateTitle}
        />
      </div>
    </AiDebateContext.Provider>
  );
}
