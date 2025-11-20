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
import RoundsSelector from "../../components/userInputs/RoundsSelector";
import ChatFooter from "../../components/userInputs/ChatFooter";
import SendButton from "../../components/userInputs/sendButton";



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
        <div className="bg-primary rounded-2xl">
          {toolButtons.map(({ title, icon: Icon }) => (
            <button
              key={title}
              type="button"
              title={title}
              className="bg-primary border border-secondary rounded-2xl p-1"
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

        {/* send button */}
        <SendButton
          isProResponding={isProResponding}
          isConResponding={isConResponding}
          stopStreaming={stopStreaming}
          handleSend={handleSend}
          InputValue={InputValue}
          debateTitle={debateTitle}
        />

        {/* Rounds Selector */}
        <RoundsSelector />
      </div>

      {/* Footer */}
      <ChatFooter />
    </div>
  );
}
