import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import StreamingResponse from "./StreamingResponse";
import TypingIndicator from "./TypingIndicator";
import { useParams } from "react-router";
import { useAiDebateContext } from "./AiDebateContext";
import { getMessages } from "../../utils/indexedDb";

export default function DebatePage() {
  const { debateId } = useParams<{ debateId: string }>();

  const {
    messages,
    isProResponding,
    isConResponding,
    currentProMsg,
    currentConMsg,
    setMessages,
    setDebateTitle,
  } = useAiDebateContext();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isLoadingFromDb, setIsLoadingFromDb] = useState<boolean>(true);

  const scrollToBottom = (smooth: boolean = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "end",
      });
    }
  };

  useEffect(() => {
    scrollToBottom(!isProResponding && !isConResponding);  }, [
    messages,
    currentProMsg,
    currentConMsg,
    isProResponding,
    isConResponding,
  ]);

  useEffect(() => {
    if (!debateId) {
      setIsLoadingFromDb(false);
      return;
    }

    setIsLoadingFromDb(true);
    getMessages(debateId)
      .then((msgs) => {
        setDebateTitle(msgs?.debateTitle ?? "Untitled");
        setMessages(msgs?.messages ?? []);
      })
      .finally(() => {
        setIsLoadingFromDb(false);
      });
  }, [debateId, setDebateTitle, setMessages]);

  // Chat Skeleton Loading
  if (isLoadingFromDb)
    return (
      <div className="text-center text-primary  h-full">
        {" "}
        Loading previous chats...
      </div>
    );

  return (
    <div className="border-5 border-green-600 relative flex flex-col w-full md:max-w-200  mx-auto">
      {/* Chat Messages Area */}
      <div className="flex-1 p-2 sm:p-4 space-y-4">
        {/* Message Bubbles */}
        <MessageBubble messages={messages} />

        {/* Current streaming message */}
        {((isProResponding && currentProMsg) ||
          (isConResponding && currentConMsg)) && (
          <StreamingResponse
            currentAssistantMessage={
              isProResponding ? currentProMsg : currentConMsg
            }
            debater={isProResponding ? "user" : "ai"}
          />
        )}

        {/* Typing Loading Animation */}
        {((isProResponding && !currentProMsg) ||
          (isConResponding && !currentConMsg)) && (
          <TypingIndicator debater={isProResponding ? "user" : "ai"} />
        )}
      </div>

      {messages.length > 0 && (
        <div className="mt-10" ref={messagesEndRef}></div>
      )}
    </div>
  );
}
