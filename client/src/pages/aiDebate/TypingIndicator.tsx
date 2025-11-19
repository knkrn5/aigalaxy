import { FaRobot } from "react-icons/fa";
import { FaUser } from "react-icons/fa6";

export default function TypingIndicator({
  debater,
}: Readonly<{
  debater: "user" | "assistant";
}>) {
  const isUser = debater === "user";

  return (
    <div
      className={`w-full flex items-center ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex items-center space-x-2 ${
          isUser ? "flex-row-reverse space-x-reverse" : ""
        }`}
      >
        <div
          className={`p-2 rounded-full flex items-center justify-center shadow-lg ${
            isUser
              ? "bg-gradient-to-br from-blue-500 to-purple-600"
              : "bg-gradient-to-br from-gray-900 to-gray-700"
          }`}
        >
          {isUser ? (
            <FaUser className="w-5 h-5 text-white" />
          ) : (
            <FaRobot className="w-5 h-5 text-white" />
          )}
        </div>
        <div
          className={`p-2 rounded-full border ${
            isUser
              ? "border-blue-400 text-white"
              : "border-gray-700 text-white"
          }`}
        >
          <div className="w-full h-4 flex items-center">
            <span
              className={`animate-bounce h-2 w-2 rounded-full ${
                isUser ? "bg-blue-400" : "bg-gray-500"
              }`}
              style={{ animationDelay: "0.1s" }}
            ></span>
            <span
              className={`animate-bounce h-2 w-2 rounded-full mx-2 ${
                isUser ? "bg-blue-400" : "bg-gray-500"
              } `}
              style={{ animationDelay: "0.2s" }}
            ></span>
            <span
              className={`animate-bounce h-2 w-2 rounded-full ${
                isUser ? "bg-blue-400" : "bg-gray-500"
              } `}
              style={{ animationDelay: "0.3s" }}
            ></span>
          </div>
        </div>
      </div>
    </div>
  );
}
