import { useEffect, useRef } from "react";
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
    isFetching,
    currentAssistantMessage,
    setMessages,
    setDebateTitle,
  } = useAiDebateContext();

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
    getMessages(debateId!).then((msgs) => {
      setDebateTitle(msgs.debateTitle);
      setMessages(msgs?.messages || []);
    });
  }, [debateId, setDebateTitle, setMessages]);

  // Chat Skeleton Loading
  if (messages.length === 0 && isFetching === false)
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
