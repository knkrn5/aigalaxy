import { useEffect, useRef, useState } from "react";
import MessageBubble from "./MessageBubble";
import StreamingResponse from "./StreamingResponse";
import TypingIndicator from "./TypingIndicator";
import { useParams } from "react-router";
import { useAiDebateContext } from "./AiDebateContext";
import { getAllDebates, getMessages } from "../../utils/indexedDb";

export default function DebatePage() {
  const { debateId } = useParams<{ debateId: string }>();

  const {
    messages,
    isProResponding,
    isConResponding,
    currentProMsg,
    currentConMsg,
    setMessages,
    setDebateTitle,
  } = useAiDebateContext();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isLoadingFromDb, setIsLoadingFromDb] = useState<boolean>(true);

  const scrollToBottom = (smooth: boolean = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: smooth ? "smooth" : "auto",
        block: "end",
      });
    }
  };

  useEffect(() => {
    scrollToBottom(!isProResponding && !isConResponding);
  }, [
    messages,
    currentProMsg,
    currentConMsg,
    isProResponding,
    isConResponding,
  ]);

  useEffect(() => {
    if (!debateId) {
      setIsLoadingFromDb(false);
      return;
    }

    let cancelled = false;

    (async () => {
      setIsLoadingFromDb(true);

      async function getMessagesFromDb(debateId: string) {
        try {
          const msgs = await getMessages(debateId);
          if (!cancelled) {
            setMessages(msgs);
            if (!cancelled) {
              setMessages(msgs);
            }
          }
        } catch (error) {
          console.error("Error loading messages from IndexedDB:", error);
        } finally {
          if (!cancelled) {
            setIsLoadingFromDb(false);
          }
        }
      }

      async function getDebateTitleFromDb(debateId: string) {
        try {
          const allDebates = await getAllDebates();
          const debate = allDebates.find((d) => d.debateId === debateId);
          if (debate && !cancelled) {
            setDebateTitle(debate.debateTitle);
          }
        } catch (error) {
          console.error("Error loading debate title from IndexedDB:", error);
        }
      }
      await Promise.all([
        getMessagesFromDb(debateId),
        getDebateTitleFromDb(debateId),
      ]);
    })();

    return () => {
      cancelled = true;
    };
  }, [debateId, setDebateTitle, setMessages]);

  // Chat Skeleton Loading
  if (isLoadingFromDb)
    return (
      <div className="text-center text-primary  h-full">
        {" "}
        Loading previous chats...
      </div>
    );

  return (
    <div className="border-5 border-green-600 relative flex flex-col w-full md:max-w-200  mx-auto">
      {/* Chat Messages Area */}
      <div className="flex-1 p-2 sm:p-4 space-y-4">
        {/* Message Bubbles */}
        <MessageBubble messages={messages} />

        {/* Current streaming message */}
        {((isProResponding && currentProMsg) ||
          (isConResponding && currentConMsg)) && (
          <StreamingResponse
            currentAssistantMessage={
              isProResponding ? currentProMsg : currentConMsg
            }
            debater={isProResponding ? "user" : "ai"}
          />
        )}

        {/* Typing Loading Animation */}
        {((isProResponding && !currentProMsg) ||
          (isConResponding && !currentConMsg)) && (
          <TypingIndicator debater={isProResponding ? "user" : "ai"} />
        )}
      </div>

      {messages.length > 0 && (
        <div className="mt-10" ref={messagesEndRef}></div>
      )}
    </div>
  );
}
