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
  const [debateTitle, setDebateTitle] = useState<string>("");

  const abortControllerRef = useRef<AbortController | null>(null);

  // Function to stop streaming
  const stopStreaming = async () => {
    console.log("Stopping stream...");

    // Cancel the fetch request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Save current partial response as a message
    if (currentAssistantMessage.trim()) {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: currentAssistantMessage.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => {
        const updated = [...prev, assistantMessage];
        void saveMessages(debateId, {
          messages: updated,
          debateTitle: debateTitle,
          chatId: debateId!,
        });
        return updated;
      });
    }

    // Reset states
    setIsFetching(false);
    setCurrentAssistantMessage("");
    abortControllerRef.current = null;
  };

  const handleGetAIResponse = async (userInput: string) => {
    if (!userInput.trim()) return;

    // Check if the input is debatable
    const isDebateAble = await chatDirectRes(
      userInput,
      "isDebatable",
      "qwen/qwen3-coder-480b-a35b-instruct"
    );
    if (isDebateAble) {
      const res = await chatDirectRes(
        userInput,
        "titleGenerator",
        "meta/llama-3.3-70b-instruct"
      );
      setDebateTitle(res);
    } else {
      return;
    }

    navigate(`/ai-debate/${debateId}`);

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userInput.trim(),
      timestamp: new Date(),
    };

    const baseHistory = [...messages, userMessage];
    await saveMessages(debateId, {
      messages: baseHistory,
      debateTitle: debateTitle,
      chatId: debateId!,
    });
    setMessages((prev) => [...prev, userMessage]);
    setIsFetching(true);
    setCurrentAssistantMessage("");

    // Create new AbortController for this request
    const controller = new AbortController();
    abortControllerRef.current = controller;

    fetch(`${API_URL}/aichats/aichat-res-manu`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: userInput,
        model: "google/gemma-3-1b-it",
        chat_history: messages,
      }),
      signal: controller.signal, // Add abort signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder("utf-8");

        let fullResponse = "";

        function readStream(): Promise<void> {
          return (
            reader?.read().then(async ({ value, done }) => {
              if (done || controller.signal.aborted) {
                // Finalize the assistant message if not cancelled
                if (fullResponse.trim() && !controller.signal.aborted) {
                  const assistantMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: "assistant",
                    content: fullResponse.trim(),
                    timestamp: new Date(),
                  };

                  setMessages((prev) => {
                    const updated = [...prev, assistantMessage];
                    void saveMessages(debateId!, {
                      messages: updated,
                      debateTitle: debateTitle,
                      chatId: debateId!,
                    });
                    return updated;
                  });
                }
                setIsFetching(false);
                setCurrentAssistantMessage("");
                abortControllerRef.current = null;
                return Promise.resolve();
              }

              const chunk = decoder.decode(value);
              const lines = chunk.split("/n");

              for (const line of lines) {
                if (line.startsWith("data: ")) {
                  const message = line.replace(/^data: /, "");

                  // Check for special messages
                  // if (message === "[STREAM_CANCELLED]") {
                  //   stopStreaming();
                  //   return Promise.resolve();
                  // }
                  // if (message.startsWith("[ERROR:")) {
                  //   console.error("Stream error:", message);
                  //   continue;
                  // }

                  fullResponse += message;
                  setCurrentAssistantMessage(fullResponse);
                }
              }

              return readStream();
            }) || Promise.resolve()
          );
        }

        return readStream();
      })
      .catch((error) => {
        console.log(error.name);
        if (error.name === "AbortError") {
          console.log("Fetch aborted by user");
        } else if (axios.isAxiosError(error)) {
          console.error("Axios error fetching AI response:", error.message);
        } else {
          console.error("Error fetching AI response:", error);
        }
      })
      .finally(() => {
        setIsFetching(false);
        setCurrentAssistantMessage("");
        abortControllerRef.current = null;
      });
  };

  const contextValue = useMemo(
    () => ({ messages, isFetching, currentAssistantMessage, setMessages }),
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
          stopStreaming={stopStreaming}
          debateTitle={debateTitle}
        />
      </div>
    </AiDebateContext.Provider>
  );
}
