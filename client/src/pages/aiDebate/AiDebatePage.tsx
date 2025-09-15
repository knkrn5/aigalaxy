import { useEffect, useState, useRef } from "react";
import TypingIndicator from "./TypingIndicator";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";
import StreamingResponse from "./StreamingResponse";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AiDebatePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>("");
  // const [selectedModel, setSelectedModel] = useState<string>(
  //   "google/gemma-3-1b-it"
  // );
  const [currentAssistantMessage, setCurrentAssistantMessage] =
    useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // const scrollToBottom = () => {
  //   messagesEndRef.current?.scrollIntoView({
  //     block: "end",
  //     behavior: "instant",
  //   });
  // };

  const scrollToBottom = (smooth: boolean = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "end",
      });
    }
  };

  useEffect(() => {
    scrollToBottom(!isFetching);
  }, [messages, currentAssistantMessage, isFetching]);

  const handleGetAIResponse = (userInput: string) => {
    if (!userInput.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userInput.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsFetching(true);
    // setCurrentAssistantMessage("");

    fetch(`${BACKEND_URL}/aichats/aichat-res-manu`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: userInput,
        model: "google/gemma-3-1b-it",
        chat_history: messages,
      }),
    })
      .then((response) => {
        const reader = response.body?.getReader();
        const decoder = new TextDecoder("utf-8");

        let fullResponse = "";

        function readStream() {
          reader?.read().then(({ value, done }) => {
            if (done) {
              // Finalize the assistant message
              if (fullResponse.trim()) {
                console.log("checking if this is getting executed");
                const assistantMessage: Message = {
                  id: (Date.now() + 1).toString(),
                  role: "assistant",
                  content: fullResponse.trim(),
                  timestamp: new Date(),
                };
                setMessages((prev) => [...prev, assistantMessage]);
              }
              // setCurrentAssistantMessage("");
              setIsFetching(false);
              return;
            }

            const chunk = decoder.decode(value);
            const lines = chunk.split("/n");

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const message = line.replace(/^data: /, "");
                fullResponse += message;

                setCurrentAssistantMessage(fullResponse);
              }
            }

            readStream();
          });
        }
        readStream();
      })
      .catch((error) => {
        console.error("Error fetching AI response:", error);
        setIsFetching(false);
        setCurrentAssistantMessage("");
      })
      .finally(() => {
        setCurrentAssistantMessage("");
      });
  };

  return (
    <div className="relative flex flex-col item-center justify-center w-200 max-sm:w-fit h-calc[screen-72px] mx-auto">
      {/* Chat Messages Area */}
      <div className="overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className=" text-center pt-12">
            <div className="text-6xl ">🌌</div>
            <h2 className="text-2xl text-center font-bold text-theme">
              Welcome to AI Galaxy
            </h2>
          </div>
        ) : (
          <>
            {/* Message Bubbles */}
            <MessageBubble messages={messages} />

            {/* Current streaming message */}
            {isFetching && currentAssistantMessage && (
              <StreamingResponse
                currentAssistantMessage={currentAssistantMessage}
              />
            )}

            {/* Ai response Loading Animation */}
            {isFetching && !currentAssistantMessage && <TypingIndicator />}
          </>
        )}
        <div className="p-2 h-10" ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <ChatInput
        inputValue={inputValue}
        setInputValue={setInputValue}
        isFetching={isFetching}
        handleGetAIResponse={handleGetAIResponse}
      />
    </div>
  );
}
