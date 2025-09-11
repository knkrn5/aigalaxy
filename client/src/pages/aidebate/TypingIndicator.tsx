import React from "react";
import { FaRobot } from "react-icons/fa";

export default function TypingIndicator() {
  return (
    <div className="w-fit h-fit flex item-center space-x-2">
      <div className="bg-gradient-to-br from-purple-500 to-pink-600  p-2 rounded-full flex items-center justify-center">
        <FaRobot className="w-5 h-5 text-white" />
      </div>
      <div className="border border-purple-600 text-white p-2 rounded-full">
        <div className="w-full h-4 flex items-center">
          <span
            className="animate-bounce h-2 w-2 bg-purple-500 rounded-full"
            style={{ animationDelay: "0.1s" }}
          ></span>
          <span
            className="animate-bounce h-2 w-2 bg-purple-500 rounded-full  mx-2"
            style={{ animationDelay: "0.2s" }}
          ></span>
          <span
            className="animate-bounce h-2 w-2 bg-purple-500 rounded-full "
            style={{ animationDelay: "0.3s" }}
          ></span>
        </div>
      </div>
    </div>
  );
}
