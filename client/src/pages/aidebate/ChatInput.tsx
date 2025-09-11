import React from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoIosSend } from "react-icons/io";

interface ChatInputProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  isFetching: boolean;
  handleGetAIResponse: (message: string) => void;
}

export default function ChatInput({
  inputValue,
  setInputValue,
  isFetching,
  handleGetAIResponse,
}: Readonly<ChatInputProps>) {
  return (
    <div className="flex gap-3 items-end max-w-4xl mx-auto">
      <div className="flex-1">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (
              e.key === "Enter" &&
              !e.shiftKey &&
              !isFetching &&
              inputValue.trim()
            ) {
              e.preventDefault();
              handleGetAIResponse(inputValue);
            }
          }}
          placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
          className="w-full px-4 py-2 rounded-md bg-blue-800 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          disabled={isFetching}
          rows={1}
        />
      </div>
      <button
        onClick={() => handleGetAIResponse(inputValue)}
        disabled={isFetching || !inputValue.trim()}
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        title="Send message"
      >
        {isFetching ? (
          <AiOutlineLoading3Quarters className="w-5 h-5 animate-spin" />
        ) : (
          <IoIosSend className="w-5 h-5" />
        )}
      </button>
    </div>
  );
}
