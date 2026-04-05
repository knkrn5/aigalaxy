import { IoIosArrowDropdown } from "react-icons/io";
import MarkdownRenderer from "../../components/markdown/MarkdownRenderer";
import MessageAvatar from "../../components/markdown/MessageAvatar";
import type { CurrentMsgState } from "../../types";
import { useState } from "react";
import { useAutoScroll } from "../../hooks/useAutoScroll";

export default function StreamingResponse({
  debater,
  currentAssistantMessage,
}: Readonly<{
  debater: "user" | "assistant";
  currentAssistantMessage: CurrentMsgState;
}>) {
  const [showReasoning, setShowReasoning] = useState<boolean>(false);
  const { messagesEndRef } = useAutoScroll({
    dependencies: [currentAssistantMessage.reasoning, showReasoning],
    smooth: true,
  });
  const isUser = debater === "user";

  console.log("current streaming msg", currentAssistantMessage, isUser);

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
        {/* {currentAssistantMessage.reasoning && (
          <div>
            <button
              onClick={() => setShowReasoning(!showReasoning)}
              className={`flex hover-bg-tertiary p-1 rounded-lg justify-between items-center gap-2 text-primary font-Archivo-Black font-extrabold transition-opacity cursor-pointer`}
            >
              {showReasoning ? "Collaspe Reasoning" : "Expand Reasoning"}
              <IoIosArrowDropdown
                size={20}
                className={`transition-transform duration-300 ease-in-out ${showReasoning ? "rotate-180" : ""}`}
              />
            </button>
            <MarkdownRenderer
              message={currentAssistantMessage.reasoning}
              className={`italic font-mono pl-5 mt-2 border-l-2 border-secondary origin-top transform-gpu transition-[max-height,opacity,transform] duration-300 ease-in-out ${
                showReasoning
                  ? "max-h-80 overflow-y-auto opacity-100 scale-y-100"
                  : "max-h-0 overflow-hidden opacity-0 scale-y-95 pointer-events-none"
              }`}
            />
          </div>
        )} */}
        {currentAssistantMessage.reasoning && (
          <div>
            <button
              onClick={() => setShowReasoning(!showReasoning)}
              className={`flex hover-bg-tertiary p-1 rounded-lg justify-between items-center gap-2 text-primary font-Archivo-Black font-extrabold transition-opacity cursor-pointer`}
            >
              {showReasoning ? "Collaspe Reasoning" : "Expand Reasoning"}
              <IoIosArrowDropdown
                size={20}
                className={`transition-transform duration-300 ease-in-out ${showReasoning ? "rotate-180" : ""}`}
              />
            </button>
            <div
              className={`origin-top transform-gpu transition-[max-height,opacity,transform] duration-300 ease-in-out ${
                showReasoning
                  ? "mt-2 max-h-80 overflow-y-auto opacity-100 scale-y-100"
                  : `${currentAssistantMessage.reasoning && !currentAssistantMessage.content ? "max-h-10" : "max-h-0"} overflow-y-auto opacity-100 scale-y-95 pointer-events-none`
              }`}
            >
              <MarkdownRenderer
                message={currentAssistantMessage.reasoning}
                className="italic font-mono pl-5 border-l-2 border-secondary"
              />
              <div ref={messagesEndRef}></div>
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
