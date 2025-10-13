import { useState, useRef, useMemo } from "react";
import ChatInput from "./ChatInput";
import { Outlet, useNavigate, useParams } from "react-router";
import { AiDebateContext } from "./AiDebateContext";
import { chatDirectRes } from "../../utils/chatDirectRes";
import { debateRequest, stopStreaming } from "../../utils/debateRequest";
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
    debateId = Math.random().toString(36).substring(2, 10);
  }

  // console.log(debateId);

  const [messages, setMessages] = useState<Message[]>([]);

  // const { messages, setMessages } = useAiDebateStore();

  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [currentAssistantMessage, setCurrentAssistantMessage] =
    useState<string>("");
  const [debateTitle, setDebateTitle] = useState<string>("Untitled");

  const abortControllerRef = useRef<AbortController | null>(null);

  const handleGetAIResponse = async (userInput: string) => {
    try {
      if (!userInput.trim()) return;
      let title = "Untitled";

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

      await proDebater({
        API_URL,
        userInput,
        debateId,
        debateTitle: debateTitle || title,
        messages,
        currentAssistantMessage,
        setMessages,
        setIsFetching,
        setCurrentAssistantMessage,
        abortControllerRef,
      });
      console.log("pro answer ended ", userInput);

      await conDebater({
        API_URL,
        userInput,
        debateId,
        debateTitle: debateTitle || title,
        messages,
        currentAssistantMessage,
        setMessages,
        setIsFetching,
        setCurrentAssistantMessage,
        abortControllerRef,
      });
      console.log("con answering ended ", userInput);

      /* debateRequest({
        API_URL,
        userInput,
        debateId,
        debateTitle: debateTitle || title,
        messages,
        currentAssistantMessage,
        setMessages,
        setIsFetching,
        setCurrentAssistantMessage,
        abortControllerRef,
      }); */
    } catch (error) {
      console.error("Error checking if input is debatable:", error);
    }
  };

  const contextValue = useMemo(
    () => ({
      messages,
      isFetching,
      currentAssistantMessage,
      setMessages,
      setDebateTitle,
    }),
    [messages, isFetching, currentAssistantMessage]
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
          isFetching={isFetching}
          handleGetAIResponse={handleGetAIResponse}
          stopStreaming={() =>
            stopStreaming(
              abortControllerRef,
              setIsFetching,
              setCurrentAssistantMessage
            )
          }
          debateTitle={debateTitle}
        />
      </div>
    </AiDebateContext.Provider>
  );
}
