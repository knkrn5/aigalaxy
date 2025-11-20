import { FaRobot, FaUser } from "react-icons/fa";

interface MessageAvatarProps {
  readonly role: "user" | "assistant";
  readonly className?: string;
}

export default function MessageAvatar({ role, className = "" }: MessageAvatarProps) {
  const isUser = role === "user";

  /* function msgAvatar(model: string) {
    switch (model) {
      case "gpt-oss":
        return "gpt";
      case "gemma":
        return "gemma";
      case "llama":
        return "llama";
      case "qwen":
        return "qwen";
      default:
        return "robot";
    }
  } */

  return (
    <div
      className={`flex shrink-0 w-10 h-10 rounded-full items-center justify-center ${isUser
        ? "bg-linear-to-br from-blue-500 to-purple-600"
        : "bg-linear-to-br from-gray-900 to-gray-700"
        } ${className}`}
    >
      {isUser ? (
        <FaUser className="w-5 h-5 text-white shadow-lg" />
      ) : (
        <FaRobot className="w-5 h-5 text-white shadow-lg" />
      )}
    </div>
  );
}

