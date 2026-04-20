// AiDebateContext.tsx
import { createContext, useContext } from "react";
import type { Message, CurrentMsgState } from "../types";

export interface AiDebateContextType {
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
  if (!context) throw new Error("Either Value of AiDebateContext is null Or useAiDebateContext is not within Provider");
  return context;
};
