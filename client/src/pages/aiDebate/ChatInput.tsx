import { IoIosSend } from "react-icons/io";
import { FaStop } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../stores/hook";
import {
  setMaxRounds,
  setProDebaterModel,
  setConDebaterModel,
} from "../../stores/slices/debateSlice";
import { FaCaretUp } from "react-icons/fa";
import { IoAddSharp } from "react-icons/io5";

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
  const [placeholder, setPlaceholder] = useState("Ask Anything...");

  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const { maxRounds, proDebaterModel, conDebaterModel } = useAppSelector(
    (state) => state.debate
  );

  const [showRounds, setShowRounds] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  const handleSend = () => {
    handleGetAIResponse(InputValue);
    setInputValue("");
  };

  // useEffect(() => {
  //   const placeholderMessages = [
  //     "Ask anything. Type @ for mentions.",
  //     "Need evidence for your claim?",
  //     "Try 'Compare arguments on climate policy'",
  //   ];

  //   const rotation = setInterval(() => {
  //     setPlaceholder((prev) => {
  //       const nextIndex =
  //         (placeholderMessages.indexOf(prev) + 1) % placeholderMessages.length;
  //       return placeholderMessages[nextIndex];
  //     });
  //   }, 1000);

  //   return () => clearInterval(rotation);
  // }, []);

  useEffect(() => {
    if (textAreaRef.current) {
      const textarea = textAreaRef.current;
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [InputValue]);

  const toolButtons = [
    { title: "Search", icon: IoAddSharp },
    { title: "Shuffle", icon: IoIosSend },
    { title: "Idea", icon: IoIosSend },
  ];

  return (
    <div className=" relative w-[95%] md:max-w-200 mx-auto">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[auto_auto] gap-2 p-2 rounded-4xl bg-tertiary border border-secondary">
        <div>
          {toolButtons.map(({ title, icon: Icon }) => (
            <button
              key={title}
              type="button"
              title={title}
              className="bg-primary rounded-full p-1"
            >
              <Icon size={24} className="p-1 text-primary hover:scale-105" />
            </button>
          ))}
        </div>


        <div className="col-start-1 col-end-4 row-start-1 row-end-2">
          {debateTitle ? (
            <div
              className={`text-center text-sm text-primary font-extrabold bg-primary p-2 rounded-t-3xl  rounded-b-md `}
            >
              {debateTitle}
            </div>
          ) : (
            <textarea
              ref={textAreaRef}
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
              placeholder={placeholder}
              className="w-full max-h-40 px-4 py-2 rounded-md text-primary text-placeholder focus:outline-none resize-none"
              disabled={isProResponding || isConResponding}
              rows={1}
            />
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            console.log("button clicked");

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
          className={` ${isProResponding || isConResponding ? "bg-red-600" : "bg-blue-500"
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

        {/* Rounds Selector */}
        <div className="[grid-area:2/2/3/3] relative flex justify-center items-center">
          <button
            type="button"
            title="select rounds"
            className="flex flex-row justify-center items-center text-primary bg-primary font-bold px-2 py-1 rounded-full cursor-pointer"
            onClick={() => setShowRounds(!showRounds)}
          >
            {maxRounds}<FaCaretUp
              size={20}
              className={` ${showRounds && "rotate-180"} transform duration-200`}
            />
          </button>
          <div
            className={`absolute bottom-full flex flex-col ${showRounds ? "scale-100" : "scale-0"
              } origin-bottom transition-transform duration-200`}
          >
            {[1, 2, 3].map((round) => (
              <button
                key={round}
                type="button"
                onClick={() => {
                  dispatch(setMaxRounds(round));
                  setShowRounds(false);
                }}
                className={` ${maxRounds === round
                  ? "bg-blue-500 text-white"
                  : "bg-gray-300 text-gray-700 hover-bg-gray-400"
                  }  px-3 py-1 rounded-full  cursor-pointer`}
                title={`Set Max Rounds to ${round}`}
              >
                {round}
              </button>
            ))}
          </div>
        </div>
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
