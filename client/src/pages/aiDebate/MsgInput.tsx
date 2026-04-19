import { useEffect, useRef, useState } from "react";
import RoundsSelector from "../../components/MsgInputComponents/RoundsSelector";
import ChatFooter from "../../components/MsgInputComponents/InputFooter";
import SendButton from "../../components/MsgInputComponents/SendButton";
import RoundTypeSelector from "../../components/MsgInputComponents/RoundTypeSelector";
import { useAppSelector } from "../../stores/hook";
import { DebaterSelector } from "../../components/MsgInputComponents/DebaterSelector";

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
  const { roundMode } = useAppSelector((state) => state.debate);
  // const [placeholder, setPlaceholder] = useState("Ask Anything...");

  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleSend = () => {
    if (isProResponding || isConResponding) {
      stopStreaming();
    } else {
      const trimmedInput = InputValue.trim();
      if (roundMode === "withUser" && !trimmedInput) {
        return;
      }

      handleGetAIResponse(trimmedInput);
      setInputValue("");
    }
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

  return (
    <div className=" relative w-[95%] md:max-w-200 mx-auto">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[auto_auto] gap-2 pt-1 pb-1 px-1 rounded-4xl bg-tertiary border border-secondary">
        <div className="col-start-1 col-end-4 row-start-1 row-end-2">
          {debateTitle && (
            <div
              className={`text-center text-sm text-primary font-extrabold bg-primary p-2 rounded-t-3xl  rounded-b-md `}
            >
              {debateTitle}
            </div>
          )}

          <textarea
            ref={textAreaRef}
            value={InputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              const canSendOnEnter =
                roundMode === "withUser" ? !!InputValue.trim() : !!(InputValue.trim() || debateTitle);

              if (e.key === "Enter" && !e.shiftKey && !isProResponding && !isConResponding && canSendOnEnter) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={
              roundMode === "withUser"
                ? "Type your argument here..."
                : "Type an opening topic or press Enter for next turn..."
            }
            className="w-full max-h-40 px-4 py-2 rounded-md text-primary text-placeholder focus:outline-none resize-none"
            disabled={isProResponding || isConResponding}
            rows={1}
          />
        </div>

        {/* Round Type Selector */}
        <RoundTypeSelector />

        {/* Rounds Selector */}
        {/* <RoundsSelector /> */}
        <DebaterSelector />

        {/* send button */}
        <SendButton
          isProResponding={isProResponding}
          isConResponding={isConResponding}
          handleSend={handleSend}
          InputValue={InputValue}
          debateTitle={debateTitle}
          roundMode={roundMode}
        />
      </div>

      {/* Footer */}
      <ChatFooter />
    </div>
  );
}
