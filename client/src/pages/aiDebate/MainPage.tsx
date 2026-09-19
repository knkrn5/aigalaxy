import { MsgInput } from "./MsgInput";
import { Outlet, useParams } from "react-router";
import { AiDebateContext } from "../../contexts/DebateContext";
import { useDebateManager } from "../../hooks/useDebateManager";
import { v4 as uuidv4 } from "uuid";

export default function AiDebatePage() {
  let { debateId } = useParams<{ debateId: string }>();
  if (!debateId) {
    debateId = uuidv4();
  }

  const {
    handleGetAIResponse,
    stopStreaming,
    contextValue,
    homeContainerRef,
  } = useDebateManager(debateId);

  return (
    <AiDebateContext.Provider value={contextValue}>
      <div className="h-full w-full grid grid-rows-[1fr_auto]">
        {/* Chat Messages Area */}
        <div ref={homeContainerRef} className=" overflow-y-auto space-y-4">
          <Outlet />
        </div>

        {/* Msg Input Area */}
        <MsgInput
          handleGetAIResponse={handleGetAIResponse}
          stopStreaming={() => stopStreaming()}
        />
      </div>
    </AiDebateContext.Provider>
  );
}
