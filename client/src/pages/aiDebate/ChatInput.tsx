import { IoIosSend } from "react-icons/io";
import { FaStop } from "react-icons/fa";

interface ChatInputProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  isFetching: boolean;
  handleGetAIResponse: (message: string) => void;
  stopStreaming: () => void;
}

export default function ChatInput({
  inputValue,
  setInputValue,
  isFetching,
  handleGetAIResponse,
  stopStreaming,
}: Readonly<ChatInputProps>) {
  return (
    <div className="flex sticky bottom-0 gap-2 w-[90%] mx-auto p-2  rounded-full bg-tertiary border border-secondary">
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
        className="w-full px-4 py-2 rounded-md text-primary text-placeholder focus:outline-none resize-none"
        disabled={isFetching}
        rows={1}
      />
      {/* </div> */}
      <button
        type="button"
        onClick={() => {
          if (!isFetching) {
            handleGetAIResponse(inputValue);
          } else {
            stopStreaming();
          }
        }}
        disabled={!isFetching && !inputValue.trim()}
        className={`${
          isFetching ? "bg-red-600" : "bg-blue-500"
        } text-white p-2 rounded-full  cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
        title={isFetching ? "Stop streaming" : "Send message"}
      >
        {isFetching ? (
          <FaStop className="p-1 w-5 h-5 text-white hover:scale-105" />
        ) : (
          <IoIosSend className="w-5 h-5 hover:scale-105" />
        )}
      </button>
    </div>
  );
}
