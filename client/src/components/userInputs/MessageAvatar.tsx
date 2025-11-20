import { FaRobot, FaUser } from "react-icons/fa";

interface MessageAvatarProps {
  role: "user" | "assistant";
  className?: string;
}

export default function MessageAvatar({ role, className = "" }: MessageAvatarProps) {
  const isUser = role === "user";
  
  return (
    <div
      className={`flex flex-shrink-0 w-10 h-10 rounded-full items-center justify-center ${
        isUser
          ? "bg-gradient-to-br from-blue-500 to-purple-600"
          : "bg-gradient-to-br from-gray-900 to-gray-700"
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

