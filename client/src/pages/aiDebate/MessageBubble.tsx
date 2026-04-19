import { useState } from "react";
import MarkdownRenderer from "../../components/MsgComponents/MarkdownRenderer";
import MessageAvatar from "../../components/MsgComponents/MessageAvatar";
import type { Message } from "../../types";
import MessageFooter from "../../components/MsgComponents/MessageFooter";
import { IoIosArrowDropdown } from "react-icons/io";

export default function MessageBubble({
  messages,
}: Readonly<{
  messages: Message[];
}>) {
  const [expandedReasoningById, setExpandedReasoningById] = useState<Record<string, boolean>>({});

  const toggleReasoning = (messageId: string) => {
    setExpandedReasoningById((prev) => ({
      ...prev,
      [messageId]: !prev[messageId],
    }));
  };

  return (
    <>
      {messages.map((message) => {
        const isExpanded = !!expandedReasoningById[message.id];

        return (
          <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} mb-4`}>
            <div className={`flex flex-col max-w-[90%]`}>
              {/* Message Bubble */}
              <div
                className={`relative rounded-t-2xl px-4 py-3 ${message.role === "user" ? "msg-bubble" : "msg-bubble2"}`}
              >
                {/* Avatar */}
                <MessageAvatar
                  role={message.role}
                  className={message.role === "user" ? "absolute -top-5 -right-2" : "absolute -top-5 -left-2"}
                />

                {message.fullMsg.reasoning && (
                  <div>
                    <button
                      onClick={() => toggleReasoning(message.id)}
                      className={`flex hover-bg-tertiary p-1 rounded-lg justify-between items-center gap-2 text-primary font-Archivo-Black font-extrabold transition-opacity cursor-pointer`}
                    >
                      {isExpanded ? "Hide Reasoning" : "Show Reasoning"}
                      <IoIosArrowDropdown
                        size={20}
                        className={`transition-transform duration-300 ease-in-out ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                    <MarkdownRenderer
                      message={message.fullMsg.reasoning}
                      className={`italic font-mono pl-5 mt-2 border-l-2 border-secondary origin-top transform-gpu transition-[max-height,opacity,transform] duration-300 ease-in-out ${
                        isExpanded
                          ? "max-h-80 overflow-y-auto opacity-100 scale-y-100"
                          : "max-h-0 overflow-hidden opacity-0 scale-y-95 pointer-events-none"
                      }`}
                    />
                  </div>
                )}

                <MarkdownRenderer message={message.fullMsg.content} />
              </div>

              {/* Message Footer */}
              <MessageFooter
                msgId={message.id}
                role={message.role}
                name={message.name}
                content={message.fullMsg.content}
              />
            </div>
          </div>
        );
      })}
    </>
  );
}
