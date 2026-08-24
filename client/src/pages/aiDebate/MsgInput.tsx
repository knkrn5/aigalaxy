import { useEffect, useRef, useState } from "react";
import { MsgInputFooter } from "../../components/MsgInputComponents/MsgInputFooter";
import SendButton from "../../components/MsgInputComponents/SendButton";
import { RoundModeSelector } from "../../components/MsgInputComponents/RoundModeSelector";
import { useAppSelector } from "../../stores/storeHook";
import { DebaterSelector } from "../../components/MsgInputComponents/DebaterSelector";
import FileSelector, { type UploadItem } from "../../components/MsgInputComponents/FileSelector";
import { RxCross2 } from "react-icons/rx";

interface MsgInputProps {
  isProResponding: boolean;
  isConResponding: boolean;
  handleGetAIResponse: (message: string) => void;
  stopStreaming: () => void;
  debateId: string;
  debateTitle: string;
}

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export function MsgInput({
  // isFetching,
  isProResponding,
  isConResponding,
  handleGetAIResponse,
  stopStreaming,
  debateTitle,
}: Readonly<MsgInputProps>) {
  const [InputValue, setInputValue] = useState<string>("");
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const { roundMode } = useAppSelector((state) => state.debate);
  // const [placeholder, setPlaceholder] = useState("Ask Anything...");

  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const hideTextBox = (roundMode !== "withUser" && debateTitle.trim()) || false;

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

    console.log("previous uploads", uploads);
  }, [InputValue]);

  const removeImage = (index: number) => {
    setUploads((prev) => {
      // const target = prev[index];
      /*    if (target) {
        URL.revokeObjectURL(target.previewUrl);
      } */
      return prev.filter((_, i) => i !== index);
    });
  };

  return (
    <div className="relative w-[95%] md:max-w-200 mx-auto ">
      <div className="grid grid-rows-[auto_auto] gap-2 pt-1 pb-0.5 px-1 rounded-4xl bg-tertiary border border-secondary ">
        <div className="min-w-0 overflow-hidden">
          {/* files */}
          {uploads.length > 0 && (
            <div className="flex flex-row flex-nowrap gap-2 p-2 w-full min-w-0 overflow-x-auto">
              {uploads.map((item) => (
                <div key={item.id} className="relative  shrink-0 flex flex-col gap-1 w-16 ">
                  <button
                    type="button"
                    className="init-button absolute top-2 right-2 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center"
                    onClick={() => removeImage(uploads.indexOf(item))}
                  >
                    <RxCross2 />
                  </button>

                  <img
                    src={`${SERVER_URL}/files/${item.serverFileName}`}
                    alt=""
                    className="w-16 h-16 object-cover rounded-md"
                  />

                  {item.serverFileName?.endsWith(".pdf") && (
                    // <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 text-white text-xs font-bold rounded-md">
                    //   PDF
                    // </div>
                    <div className="w-16 h-16 overflow-hidden rounded-md">
                      <embed
                        src={`${SERVER_URL}/files/${item.serverFileName}`}
                        type="application/pdf"
                        className="w-full h-full"
                      />
                    </div>
                  )}
                  {item.isUploading && (
                    <progress value={item.progress} max={100} className="w-full h-2 rounded bg-secondary">
                      {item.progress}%
                    </progress>
                  )}
                  {/* {item.error && <span className="text-xs text-red-500">{item.error}</span>} */}
                </div>
              ))}
            </div>
          )}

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
              roundMode === "withUser" ? "Type your argument here..." : "Type an opening topic for debate..."
            }
            className={`w-full max-h-40 px-4 py-2 rounded-md text-primary text-placeholder focus:outline-none resize-none ${hideTextBox ? "hidden" : ""}`}
            disabled={isProResponding || isConResponding}
            rows={1}
          />
        </div>

        <div className="flex justify-between">
          {/* Round Mode Selector */}
          <RoundModeSelector />
          <FileSelector setUploads={setUploads} />

          {/* Debater Selector */}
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
      </div>

      {/* Footer */}
      <MsgInputFooter />
    </div>
  );
}
