import { useState, useRef, useMemo, useEffect } from "react";
import ChatInput from "./ChatInput";
import { Outlet, useNavigate, useParams } from "react-router";
import { AiDebateContext } from "./AiDebateContext";
import { chatDirectRes } from "../../utils/chatDirectRes";
// import { debateRequest, stopStreaming } from "../../utils/debateRequest";
import { proDebater } from "../../utils/proDebater";
import { conDebater } from "../../utils/conDebater";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export interface Message {
  id: string;
  role: "user" | "assistant";
  name?: string;
  content: string;
  timestamp: Date;
}

export default function AiDebatePage() {
  const navigate = useNavigate();

  let { debateId } = useParams<{ debateId: string }>();
  if (!debateId) {
    debateId = crypto.randomUUID();
  }

  const [messages, setMessages] = useState<Message[]>([]);
  const [isProResponding, setIsProResponding] = useState<boolean>(false);
  const [isConResponding, setIsConResponding] = useState<boolean>(false);

  const [currentProMsg, setCurrentProMsg] = useState<string>("");
  const [currentConMsg, setCurrentConMsg] = useState<string>("");

  const [debateTitle, setDebateTitle] = useState<string>("Untitled");

  const abortControllerRef = useRef<AbortController | null>(null);

  const stopStreaming = () => {
    console.log("Stopping stream...");

    // Cancel the fetch request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Save current partial response as a message
    // if (currentAssistantMessage.trim()) {
    //     const assistantMessage: Message = {
    //         id: (Date.now() + 1).toString(),
    //         role: "assistant",
    //         content: currentAssistantMessage.trim(),
    //         timestamp: new Date(),
    //     };

    //     setMessages((prev) => {
    //         const updated = [...prev, assistantMessage];
    //         void saveMessages(debateId, {
    //             messages: updated,
    //             debateTitle: debateTitle,
    //             chatId: debateId!,
    //         });
    //         return updated;
    //     });
    // }

    // Reset states
    setIsProResponding(false);
    setIsConResponding(false);
    setCurrentProMsg("");
    setCurrentConMsg("");
    abortControllerRef.current = null;
  };

  const handleGetAIResponse = async (userInput: string) => {
    try {
      if (!userInput.trim()) return;
      let title = debateTitle;

      // Check if the input is debatable
      // const isDebateAble = await chatDirectRes(
      //   userInput,
      //   "isDebatable",
      //   "qwen/qwen3-coder-480b-a35b-instruct"
      // );
      // if (isDebateAble) {
      // const res = await chatDirectRes(
      //   userInput,
      //   "titleGenerator",
      //   "meta/llama-3.3-70b-instruct"
      // );
      // setDebateTitle(res);
      // } else {
      //   return;
      // }

      if (!debateTitle || debateTitle === "Untitled") {
        const res = await chatDirectRes(
          userInput,
          "titleGenerator",
          "qwen/qwen3-coder-480b-a35b-instruct"
        );
        title = res;
        setDebateTitle(res);
      }

      navigate(`/ai-debate/${debateId}`);

      let latestMessages = messages;

      for (let i = 0; i < 2; i++) {
        latestMessages = await proDebater({
          API_URL,
          userInput,
          debateId,
          debateTitle: debateTitle || title,
          debateHistory: latestMessages,
          // currentProMsg,
          setMessages,
          setIsProResponding,
          setCurrentProMsg,
          abortControllerRef,
        });
        console.log("pro response", latestMessages);

        latestMessages = await conDebater({
          API_URL,
          userInput,
          debateId,
          debateTitle: debateTitle || title,
          debateHistory: latestMessages,
          // currentConMsg,
          setMessages,
          setIsConResponding,
          setCurrentConMsg,
          abortControllerRef,
        });
        console.log("con response", latestMessages);
      }
    } catch (error) {
      console.error(error);
    }
  };

  //Using useEffect to keep messagesRef updated with latest messages
  // const messagesRef = useRef<Message[]>([]);
  // useEffect(() => {
  //   messagesRef.current = messages;
  // }, [messages]);

  const contextValue = useMemo(
    () => ({
      messages,
      // isFetching,
      // currentAssistantMessage,
      isProResponding,
      isConResponding,
      currentProMsg,
      currentConMsg,
      setMessages,
      setDebateTitle,
    }),
    [messages, isProResponding, isConResponding, currentProMsg, currentConMsg]
  );

  return (
    <AiDebateContext.Provider value={contextValue}>
      <div className="border-5 border-red-600 h-full w-full  grid grid-rows-[1fr_auto]  ">
        {/* Chat Messages Area */}
        <div className="grid-rows-1 h-full overflow-y-auto p-2 sm:p-4 space-y-4">
          <Outlet />
        </div>

        {/* Input Area */}
        <ChatInput
          debateId={debateId}
          // isFetching={isFetching}
          isProResponding={isProResponding}
          isConResponding={isConResponding}
          handleGetAIResponse={handleGetAIResponse}
          stopStreaming={() => stopStreaming()}
          debateTitle={debateTitle}
        />
      </div>
    </AiDebateContext.Provider>
  );
}
