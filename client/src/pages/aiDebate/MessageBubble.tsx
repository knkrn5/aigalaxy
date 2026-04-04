import { useState } from "react";
import MarkdownRenderer from "../../components/markdown/MarkdownRenderer";
import MessageAvatar from "../../components/markdown/MessageAvatar";
import type { Message } from "../../types";
import MessageFooter from "../../components/markdown/MessageFooter";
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
                className={`relative rounded-t-2xl px-4 py-3 ${
                  message.role === "user"
                    ? "msg-bubble"
                    : "msg-bubble2"
                }`}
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
                      className={`flex bg-gray-500 p-1 rounded-xl justify-between items-center gap-2 text-gray-300 hover:text-gray-100 transition-opacity `}
                    >
                      {isExpanded ? "Show Less" : "Show More"}
                      <IoIosArrowDropdown className={`${isExpanded ? "rotate-180" : ""}`} />
                    </button>
                    <MarkdownRenderer
                      content={message.fullMsg.reasoning}
                      className={`bg-yellow-900 text-gray-100 overflow-hidden ${isExpanded ? "h-fit" : "h-10"}`}
                    />
                  </div>
                )}

                <MarkdownRenderer content={message.fullMsg.content} />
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
