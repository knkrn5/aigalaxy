import ChatInput from "./Input";
import { Outlet, useParams } from "react-router";
import { AiDebateContext } from "../../contexts/AiDebateContext";
import { useDebateManager } from "../../hooks/useDebateManager";
import { useRef } from "react";

export default function AiDebatePage() {
  let { debateId } = useParams<{ debateId: string }>();
  if (!debateId) {
    debateId = crypto.randomUUID();
  }

  const {
    isProResponding,
    isConResponding,
    debateTitle,
    handleGetAIResponse,
    stopStreaming,
    contextValue,
    homeContainerRef,
  } = useDebateManager(debateId);

  return (
    <AiDebateContext.Provider value={contextValue}>
      <div className="border-2 border-blue-500 h-full w-full  grid grid-rows-[1fr_auto]  ">
        {/* Chat Messages Area */}
        <div ref={homeContainerRef} className="grid-rows-1 h-full overflow-y-auto p-2 sm:p-4 space-y-4">
          <Outlet />
        </div>

        {/* Input Area */}
        <ChatInput
          debateId={debateId}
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
