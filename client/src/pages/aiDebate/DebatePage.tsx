import MessageBubble from "./MessageBubble";
import StreamingResponse from "./StreamingResponse";
import TypingIndicator from "./TypingIndicator";
import { useParams } from "react-router";
import { useAiDebateContext } from "../../contexts/AiDebateContext";
import { useDebateData } from "../../hooks/useDebateData";
import { useAutoScroll } from "../../hooks/useAutoScroll";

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

  const { isLoadingFromDb } = useDebateData({
    debateId,
    setMessages,
    setDebateTitle,
  });

  const { messagesEndRef } = useAutoScroll({
    dependencies: [
      messages,
      currentProMsg,
      currentConMsg,
      isProResponding,
      isConResponding,
      isLoadingFromDb,
    ],
    smooth: !isLoadingFromDb && !isProResponding && !isConResponding,
  });

  // Chat Skeleton Loading
  if (isLoadingFromDb)
    return (
      <div className="text-center text-primary  h-full">
        {" "}
        Loading previous chats...
      </div>
    );

  return (
    <div className="relative flex flex-col w-full md:max-w-200  mx-auto">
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
            debater={isProResponding ? "user" : "assistant"}
          />
        )}

        {/* Typing Loading Animation */}
        {((isProResponding && !currentProMsg) ||
          (isConResponding && !currentConMsg)) && (
          <TypingIndicator debater={isProResponding ? "user" : "assistant"} />
        )}
      </div>

      {messages.length > 0 && (
        <div className="mt-10" ref={messagesEndRef}></div>
      )}
    </div>
  );
}
