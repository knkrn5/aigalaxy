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
  const [currentAssistantMessage, setCurrentAssistantMessage] = useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Add these for cancellation
  const abortControllerRef = useRef<AbortController | null>(null);
  const readerRef = useRef<ReadableStreamDefaultReader<Uint8Array> | null>(null);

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

  // Function to stop streaming
  const stopStreaming = () => {
    console.log("Stopping stream...");
    
    // Cancel the fetch request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Close the reader
    if (readerRef.current) {
      readerRef.current.cancel();
    }
    
    // Save current partial response as a message
    if (currentAssistantMessage.trim()) {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: currentAssistantMessage.trim() + " [Stopped by user]",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }
    
    // Reset states
    setIsFetching(false);
    setCurrentAssistantMessage("");
    abortControllerRef.current = null;
    readerRef.current = null;
  };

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
    setCurrentAssistantMessage("");

    // Create new AbortController for this request
    const controller = new AbortController();
    abortControllerRef.current = controller;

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
      signal: controller.signal, // Add abort signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const reader = response.body?.getReader();
        readerRef.current = reader;
        const decoder = new TextDecoder("utf-8");

        let fullResponse = "";

        function readStream(): Promise<void> {
          return reader?.read().then(({ value, done }) => {
            if (done || controller.signal.aborted) {
              // Finalize the assistant message if not cancelled
              if (fullResponse.trim() && !controller.signal.aborted) {
                const assistantMessage: Message = {
                  id: (Date.now() + 1).toString(),
                  role: "assistant",
                  content: fullResponse.trim(),
                  timestamp: new Date(),
                };
                setMessages((prev) => [...prev, assistantMessage]);
              }
              setIsFetching(false);
              setCurrentAssistantMessage("");
              abortControllerRef.current = null;
              readerRef.current = null;
              return Promise.resolve();
            }

            const chunk = decoder.decode(value);
            const lines = chunk.split("/n");

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const message = line.replace(/^data: /, "");
                
                // Check for special messages
                if (message === "[STREAM_CANCELLED]") {
                  stopStreaming();
                  return Promise.resolve();
                }
                if (message.startsWith("[ERROR:")) {
                  console.error("Stream error:", message);
                  continue;
                }
                
                fullResponse += message;
                setCurrentAssistantMessage(fullResponse);
              }
            }

            return readStream();
          }) || Promise.resolve();
        }
        
        return readStream();
      })
      .catch((error) => {
        if (error.name === 'AbortError') {
          console.log('Fetch aborted by user');
        } else {
          console.error("Error fetching AI response:", error);
        }
      })
      .finally(() => {
        setIsFetching(false);
        setCurrentAssistantMessage("");
        abortControllerRef.current = null;
        readerRef.current = null;
      });
  };

  return (
    <div className="relative flex flex-col w-full md:max-w-200 h-[calc(100vh-58px)] mx-auto">
      {/* Chat Messages Area */}
      <div className="flex-1 p-2 sm:p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-end justify-center h-1/2">
            <h2 className="text-2xl font-Bitcount-Grid-Double text-primary font-bold text-theme">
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

            {/* AI response Loading Animation */}
            {isFetching && !currentAssistantMessage && <TypingIndicator />}
          </>
        )}
      </div>
      
      {messages.length > 0 && (
        <div className="mt-10" ref={messagesEndRef}></div>
      )}

      {/* Stop Button - Show only when fetching */}
      {isFetching && (
        <div className="fixed top-0 justify-center pb-2">
          <button
            onClick={stopStreaming}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors duration-200 flex items-center gap-2"
          >
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
            Stop Generation
          </button>
        </div>
      )}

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