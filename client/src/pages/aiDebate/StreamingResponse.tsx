import MarkdownRenderer from "../../components/markdown/MarkdownRenderer";
import MessageAvatar from "../../components/debate/MessageAvatar";

export default function StreamingResponse({
  debater,
  currentAssistantMessage,
}: Readonly<{
  debater: "user" | "assistant";
  currentAssistantMessage: string;
}>) {
  const isUser = debater === "user";

  return (
    <div
      className={`relative mb-40 flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`prose prose-invert prose-md prose-pre:p-0 px-4 rounded-lg max-w-[80%] ${
          isUser
            ? "bg-gradient-to-br from-blue-600 to-purple-700 text-white"
            : "bg-gradient-to-br from-gray-900 to-gray-700 text-gray-100"
        }`}
      >
        {/* Avatar */}
        <MessageAvatar
          role={debater}
          className={
            isUser
              ? "absolute -top-5 -right-2"
              : "absolute -top-5 -left-2"
          }
        />
        <MarkdownRenderer content={currentAssistantMessage} />
      </div>
    </div>
  );
}
