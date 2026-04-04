import { IoIosArrowDropdown } from "react-icons/io";
import MarkdownRenderer from "../../components/markdown/MarkdownRenderer";
import MessageAvatar from "../../components/markdown/MessageAvatar";
import type { CurrentMsgState } from "../../types";

export default function StreamingResponse({
  debater,
  currentAssistantMessage,
}: Readonly<{
  debater: "user" | "assistant";
  currentAssistantMessage: CurrentMsgState;
}>) {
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
        <div>
          <button
            // onClick={() => toggleReasoning(message.id)}
            className={`flex bg-gray-500 p-1 rounded-xl justify-between items-center gap-2 text-gray-300 hover:text-gray-100 transition-opacity `}
          >
            {/* {isExpanded ? "Show Less" : "Show More"} */}
            <IoIosArrowDropdown className={``} />
          </button>
          <MarkdownRenderer
            content={currentAssistantMessage.reasoning}
            className="bg-orange-600 h-10 overflow-y-auto"
          />
        </div>
        <MarkdownRenderer content={currentAssistantMessage.content} />
      </div>
    </div>
  );
}
