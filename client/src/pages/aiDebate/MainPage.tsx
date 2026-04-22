import { MsgInput } from "./MsgInput";
import { Outlet, useParams } from "react-router";
import { AiDebateContext } from "../../contexts/DebateContext";
import { useDebateManager } from "../../hooks/useDebateManager";
import { useRef } from "react";

export default function AiDebatePage() {
  let { debateId } = useParams<{ debateId: string }>();
  if (!debateId) {
    debateId = crypto.randomUUID();
  }

  console.log("debateId", debateId);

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
      <div className="h-full w-full  grid grid-rows-[1fr_auto]  ">
        {/* Chat Messages Area */}
        <div ref={homeContainerRef} className="grid-rows-1 h-full overflow-y-auto space-y-4">
          <Outlet />
        </div>

        {/* Msg Input Area */}
        <MsgInput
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
