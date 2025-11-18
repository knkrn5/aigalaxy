import { useState, useRef, useMemo } from "react";
import ChatInput from "./ChatInput";
import { Outlet, useNavigate, useParams } from "react-router";
import { AiDebateContext } from "./AiDebateContext";
import { chatDirectRes } from "../../utils/chatDirectRes";
import { proDebater } from "../../utils/proDebater";
import { conDebater } from "../../utils/conDebater";
import { addDebate } from "../../utils/indexedDb";

import type { Message } from "../../types";
import { useAppSelector } from "../../stores/hook";

const API_URL = import.meta.env.VITE_BACKEND_URL;

export default function AiDebatePage() {
  const navigate = useNavigate();

  let { debateId } = useParams<{ debateId: string }>();
  if (!debateId) {
    debateId = crypto.randomUUID();
  }

  const [messages, setMessages] = useState<Message[]>([]);
  const [isProResponding, setIsProResponding] = useState<boolean>(false);
  const [isConResponding, setIsConResponding] = useState<boolean>(false);

  // const [isDebating, setIsDebating] = useState<boolean>(false);

  const [currentProMsg, setCurrentProMsg] = useState<string>("");
  const [currentConMsg, setCurrentConMsg] = useState<string>("");

  const [debateTitle, setDebateTitle] = useState<string>("Untitled");

  const { maxRounds, proDebaterModel, conDebaterModel } = useAppSelector(
    (state) => state.debate
  );

  const abortControllerRef = useRef<AbortController | null>(null);

  const stopStreaming = () => {
    console.log("Stopping stream...");

    // Cancel the fetch request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    // Reset states
    setIsProResponding(false);
    setIsConResponding(false);
    setCurrentProMsg("");
    setCurrentConMsg("");
    abortControllerRef.current = null;
  };

  const handleGetAIResponse = async (userInput: string) => {
    try {
      let title = debateTitle;

      // Check if the input is debatable
      if (!debateTitle || debateTitle === "Untitled") {
        const isDebateAble = await chatDirectRes(
          userInput,
          "isDebatable",
          "qwen/qwen3-coder-480b-a35b-instruct"
        );
        if (isDebateAble) {
          const res = await chatDirectRes(
            userInput,
            "titleGenerator",
            "qwen/qwen3-coder-480b-a35b-instruct"
          );
          title = res;
          console.log(title);
          setDebateTitle(res);
          await addDebate(debateId, title);
        } else {
          console.log("Topic is not debateable");
          return;
        }
      }

      // if (!debateTitle || debateTitle === "Untitled") {
      //   const res = await chatDirectRes(
      //     userInput,
      //     "titleGenerator",
      //     "qwen/qwen3-coder-480b-a35b-instruct"
      //   );
      //   title = res;
      //   console.log(title);
      //   setDebateTitle(res);
      //   await addDebate(debateId, title);
      // }

      if (!title.trim() || title === "Untitled") return;

      navigate(`/ai-debate/${debateId}`);

      let latestMessages = messages;

      for (let i = 0; i < maxRounds; i++) {
        const proResponse = await proDebater({
          API_URL,
          proDebaterModel,
          debateId,
          debateTitle: debateTitle || title,
          debateHistory: latestMessages,
          setMessages,
          setIsProResponding,
          setCurrentProMsg,
          abortControllerRef,
        });
        if (!proResponse) break;
        latestMessages = proResponse;

        const conResponse = await conDebater({
          API_URL,
          conDebaterModel,
          debateId,
          debateTitle: debateTitle || title,
          debateHistory: latestMessages,
          setMessages,
          setIsConResponding,
          setCurrentConMsg,
          abortControllerRef,
        });
        if (!conResponse) break;
        latestMessages = conResponse;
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
      <div className="h-full w-full  grid grid-rows-[1fr_auto]  ">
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
