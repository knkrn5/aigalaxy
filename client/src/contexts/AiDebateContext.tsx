// AiDebateContext.tsx
import { createContext, useContext } from "react";
import type { Message } from "./AiDebatePage";

export interface AiDebateContextType {
  // currentAssistantMessage: string;
  // isFetching: boolean;
  isProResponding: boolean;
  isConResponding: boolean;
  currentProMsg: string;
  currentConMsg: string;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setDebateTitle: React.Dispatch<React.SetStateAction<string>>;
}

export const AiDebateContext = createContext<AiDebateContextType | null>(null);

export const useAiDebateContext = () => {
  const context = useContext(AiDebateContext);
  if (!context)
    throw new Error("useAiDebateContext must be used within Provider");
  return context;
};
