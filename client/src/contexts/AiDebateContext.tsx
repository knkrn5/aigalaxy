// AiDebateContext.tsx
import { createContext, useContext } from "react";
import type { Message, CurrentMsgState } from "../types";

export interface AiDebateContextType {
  // isFetching: boolean;
  isProResponding: boolean;
  isConResponding: boolean;
  currentProMsg: CurrentMsgState;
  currentConMsg: CurrentMsgState;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setDebateTitle: React.Dispatch<React.SetStateAction<string>>;
  homeContainerRef: React.RefObject<HTMLDivElement | null>;
}

export const AiDebateContext = createContext<AiDebateContextType | null>(null);

export const useAiDebateContext = () => {
  const context = useContext(AiDebateContext);
  if (!context) throw new Error("useAiDebateContext must be used within Provider");
  return context;
};
