import { IoIosSend } from "react-icons/io";
import { FaStop } from "react-icons/fa";
import { useState } from "react";

interface ChatInputProps {
  // isFetching?: boolean;
  isProResponding: boolean;
  isConResponding: boolean;
  handleGetAIResponse: (message: string) => void;
  stopStreaming: () => void;
  debateId: string;
  debateTitle: string;
}

export default function ChatInput({
  // isFetching,
  isProResponding,
  isConResponding,
  handleGetAIResponse,
  stopStreaming,
  debateTitle,
}: Readonly<ChatInputProps>) {
  const [InputValue, setInputValue] = useState<string>("");

  const handleSend = () => {
    handleGetAIResponse(InputValue);
    setInputValue("");
  };

  return (
    <div className=" relative  w-[95%] md:max-w-200 mx-auto ">
      <div className="flex gap-2 p-2 rounded-full bg-tertiary border border-secondary">
        {/* <div className="flex-1"> */}
        {debateTitle ? (
          <div
            className={` w-[95%] text-center text-sm text-primary font-extrabold bg-primary p-2 mt-2 rounded-2xl transition-transform duration-300  `}
          >
            {debateTitle}
          </div>
        ) : (
          <textarea
            value={InputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !isProResponding &&
                !isConResponding &&
                InputValue.trim()
              ) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask Anything..."
            className="w-full px-4 py-2 rounded-md text-primary text-placeholder focus:outline-none resize-none"
            disabled={isProResponding || isConResponding}
            rows={1}
          />
        )}

        {/* </div> */}
        <button
          type="button"
          onClick={() => {
            // if (
            //   !isProResponding &&
            //   !isConResponding &&
            //   InputValue.trim() &&
            //   !debateTitle
            // ) {
            //   handleSend();
            // } else {
            //   console.log("stoping stream");
            //   stopStreaming();
            // }

            console.log("button clicked")

            if (isProResponding || isConResponding) {
              console.log("stoping stream");
              stopStreaming();
            } else {
              handleSend();
            }
          }}
          disabled={
            !isConResponding &&
            !isProResponding &&
            !InputValue.trim() &&
            !debateTitle
          }
          className={`${
            isProResponding || isConResponding ? "bg-red-600" : "bg-blue-500"
          } text-white p-2 rounded-full  cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
          title={
            isProResponding || isConResponding
              ? "Stop streaming"
              : "Send message"
          }
        >
          {isProResponding || isConResponding ? (
            <FaStop className="p-1 w-5 h-5 text-white hover:scale-105" />
          ) : (
            <IoIosSend className="w-5 h-5 hover:scale-105" />
          )}
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-primary">
        <div className="mx-auto text-xs text-center font-mono ">
          {
            <p>
              &copy; {new Date().getFullYear()} AI Galaxy. All rights reserved.
            </p>
          }
        </div>
      </footer>

      {/* debate title message */}
      {/* <div
        className={`absolute z-0 bottom-full w-[95%] text-center text-sm text-gray-500 bg-red-500 p-2 mt-2 left-1/2 -translate-x-1/2 rounded-2xl transition-transform duration-300 ${
          debateTitle ? "scale-y-100 " : "scale-y-0"
        } transform origin-bottom `}
      >
        {debateTitle}
      </div> */}
    </div>
  );
}
