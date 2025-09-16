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
    <div className="flex sticky gap-2 w-[90%] mx-auto p-2  rounded-full bottom-0 bg-secondary border border-border-default">
      {/* <div className="flex-1"> */}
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
        placeholder="Ask Anything..."
        className="w-full px-4 py-2 rounded-md text-primary placeholder:text-gray-400 focus:outline-none resize-none"
        disabled={isFetching}
        rows={1}
      />
      {/* </div> */}
      <button
        type="button"
        onClick={() => handleGetAIResponse(inputValue)}
        disabled={isFetching || !inputValue.trim()}
        className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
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
