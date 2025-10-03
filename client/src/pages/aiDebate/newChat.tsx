import { useEffect } from "react";
import { useAiDebateContext } from "./AiDebateContext";

export default function NewChat() {
  const { setMessages } =
    useAiDebateContext();

  useEffect(() => {
    setMessages([]);
  }, [setMessages]);

  return (
    <div className="flex  items-end justify-center h-1/2">
      <h2 className="text-2xl font-Bitcount-Grid-Double text-primary font-bold text-theme">
        Welcome to AI Galaxy
      </h2>
    </div>
  );
}
