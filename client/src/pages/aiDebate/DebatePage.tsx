import MessageBubble from "./MessageBubble";
import StreamingResponse from "./StreamingResponse";
import TypingIndicator from "./TypingIndicator";
import { useParams } from "react-router";
import { useAiDebateContext } from "../../contexts/AiDebateContext";
import { useDebateData } from "../../hooks/useDebateData";
import { useAutoScroll } from "../../hooks/autoScrollHooks/useAutoScroll";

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
    homeContainerRef,
  } = useAiDebateContext();

  const { isLoadingFromDb } = useDebateData({
    debateId,
    setMessages,
    setDebateTitle,
  });

  // scroll to bottom on chat switch
  useAutoScroll({
    containerRef: homeContainerRef,
    dependencies: [debateId, isLoadingFromDb],
    smooth: !isLoadingFromDb && !isProResponding && !isConResponding,
    threshold: 0,
  });

  // Chat Skeleton Loading
  if (isLoadingFromDb) return <div className="text-center text-primary  h-full"> Loading previous chats...</div>;

  return (
    // {/* Chat Messages Area */}
    <div className="border-2 border-yellow-500 relative flex flex-col w-full md:max-w-200  mx-auto p-2 sm:p-4 space-y-4 ">
      {/* Message Bubbles */}
      <MessageBubble messages={messages} />

      {/* Current streaming message */}
      {((isProResponding && currentProMsg) || (isConResponding && currentConMsg)) && (
        <StreamingResponse
          debater={isProResponding ? "user" : "assistant"}
          currentAssistantMessage={isProResponding ? currentProMsg : currentConMsg}
          homeContainerRef={homeContainerRef}
        />
      )}

      {/* Typing Loading Animation */}
      {((isProResponding && (!currentProMsg.reasoning || !currentProMsg.content)) ||
        (isConResponding && (!currentConMsg.reasoning || !currentConMsg.content))) && (
        <TypingIndicator debater={isProResponding ? "user" : "assistant"} />
      )}

      {/* {messages.length > 0 && <div className="mt-10" ref={EndDivRef}></div>} */}
    </div>
  );
}
