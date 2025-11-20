import MarkdownRenderer from "../../components/markdown/MarkdownRenderer";
import MessageAvatar from "../../components/markdown/MessageAvatar";
import type { Message } from "../../types";
import MessageFooter from "../../components/markdown/MessageFooter";


export default function MessageBubble({
  messages,
}: Readonly<{
  messages: Message[];
}>) {

  return (
    <>
      {messages.map((message) => (
        <div
          key={message.id}
          className={`flex ${message.role === "user" ? "justify-end" : "justify-start"
            } mb-4`}
        >
          <div className={`flex flex-col max-w-[90%]`}>
            {/* Message Bubble */}
            <div
              className={`relative rounded-t-2xl px-4 py-3 ${message.role === "user"
                ? "bg-linear-to-br from-blue-600 to-purple-700 text-white"
                : "bg-gray-800 border-gray-700 text-gray-100 w-full"
                }`}
            >
              {/* Avatar */}
              <MessageAvatar
                role={message.role}
                className={
                  message.role === "user"
                    ? "absolute -top-5 -right-2"
                    : "absolute -top-5 -left-2"
                }
              />

              <MarkdownRenderer content={message.content} />
            </div>

            {/* Message Footer */}
            <MessageFooter msgId={message.id} role={message.role} name={message.name} content={message.content} />

          </div>
        </div>
      ))}
    </>
  );
}
