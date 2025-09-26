import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import StreamingResponse from "./StreamingResponse";
import TypingIndicator from "./TypingIndicator";
import ChatInput from "./ChatInput";
import { useParams } from "react-router";
import type { Message } from "./AiDebatePage";
// import { useAiDebateStore } from "./aiDebateStore";
import { useAiDebateContext } from "./AiDebateContext";
// import { getMessages } from "../../utils/indexedDb";
import { saveMessages, getMessages } from "../../utils/indexedDb";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

interface DebatePageProps {
  isFetching: boolean;
  currentAssistantMessage: string;
}

export default function DebatePage() {
  // useEffect(() => {
  //   // Reset everything when debateId changes
  //   const storedMessages = localStorage.getItem(debateId || "");
  //   setMessages(storedMessages ? JSON.parse(storedMessages) : []);
  //   setIsFetching(false);
  //   setCurrentAssistantMessage("");
  //   abortControllerRef.current = null;
  // }, [debateId]);

  // const { messages } = useAiDebateStore();

  const { debateId } = useParams<{ debateId: string }>();
  // console.log("debateId", debateId);

  const { messages, isFetching, currentAssistantMessage, setMessages } =
    useAiDebateContext();

  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    getMessages(debateId || "guest").then((msgs) => {
      // console.log(msgs);
      setMessages(msgs);
    });
  }, [debateId, setMessages]);

  return (
    <div className="border-5 border-green-600 relative flex flex-col w-full md:max-w-200  mx-auto">
      {/* Chat Messages Area */}
      <div className="flex-1 p-2 sm:p-4 space-y-4">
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
      </div>

      {messages.length > 0 && (
        <div className="mt-10" ref={messagesEndRef}></div>
      )}
    </div>
  );
}
