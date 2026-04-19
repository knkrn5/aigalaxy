import { IoIosArrowDropdown } from "react-icons/io";
import MarkdownRenderer from "../../components/MsgComponents/MarkdownRenderer";
import MessageAvatar from "../../components/MsgComponents/MessageAvatar";
import type { CurrentMsgState } from "../../types";
import { useEffect, useRef, useState } from "react";
import { useAutoScroll } from "../../hooks/autoScrollHooks/useAutoScroll";

export default function StreamingResponse({
  debater,
  currentAssistantMessage,
  homeContainerRef,
}: Readonly<{
  debater: "user" | "assistant";
  currentAssistantMessage: CurrentMsgState;
  homeContainerRef: React.RefObject<HTMLDivElement | null>;
}>) {
  const [showReasoning, setShowReasoning] = useState<boolean>(false);

  const reasoningContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll for reasoning section
  const { scrollToBottom } = useAutoScroll({
    containerRef: reasoningContainerRef,
    dependencies: [currentAssistantMessage.reasoning],
    smooth: true,
    threshold: 0.1,
  });

  //Auto scroll for home container when content updates
  useAutoScroll({
    containerRef: homeContainerRef,
    dependencies: [currentAssistantMessage.content],
    smooth: true,
    threshold: 0.15,
  });

  const isUser = debater === "user";

  useEffect(() => {
    if (!showReasoning) {
      setTimeout(() => {
        scrollToBottom();
      }, 300);
    }
  }, [showReasoning]);

  return (
    <div className={`relative mb-40 flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`prose prose-invert prose-md prose-pre:p-0 py-1 px-4 rounded-lg max-w-[80%] ${
          isUser
            ? "bg-linear-to-br from-blue-600 to-purple-700 text-white"
            : "bg-linear-to-br from-gray-900 to-gray-700 text-gray-100"
        }`}
      >
        {/* Avatar */}
        <MessageAvatar role={debater} className={isUser ? "absolute -top-5 -right-2" : "absolute -top-5 -left-2"} />

        {currentAssistantMessage.reasoning && (
          <div>
            <button
              onClick={() => {
                setShowReasoning(!showReasoning);
              }}
              className={`flex hover-bg-tertiary p-1 rounded-lg justify-between items-center gap-2 text-primary font-Archivo-Black font-extrabold transition-opacity cursor-pointer`}
            >
              {showReasoning ? "Collaspe Reasoning" : "Expand Reasoning"}
              <IoIosArrowDropdown
                size={20}
                className={`transition-transform duration-300 ease-in-out ${showReasoning ? "rotate-180" : ""}`}
              />
            </button>
            <div
              ref={reasoningContainerRef}
              className={`mt-2 origin-top transform-gpu transition-[max-height,opacity,transform] duration-300 ease-in-out overflow-y-auto ${
                showReasoning
                  ? " max-h-80  opacity-100 scale-y-100"
                  : `${currentAssistantMessage.reasoning && !currentAssistantMessage.content ? "max-h-10" : "max-h-0"} opacity-100 scale-y-95 pointer-events-none`
              }`}
            >
              <MarkdownRenderer
                message={currentAssistantMessage.reasoning}
                className="italic font-mono pl-5 border-l-2 border-secondary"
              />
            </div>
          </div>
        )}
        <MarkdownRenderer
          message={currentAssistantMessage.content}
          className="italic font-mono pl-5 border-l-2 border-secondary"
        />
      </div>
    </div>
  );
}
