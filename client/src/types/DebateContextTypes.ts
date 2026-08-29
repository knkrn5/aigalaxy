import type { CurrentMsgState, Message } from "./debateTypes";

export interface AiDebateContextType {
  isProResponding: boolean;
  isConResponding: boolean;
  currentProMsg: CurrentMsgState;
  currentConMsg: CurrentMsgState;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  debateTitle: string;
  setDebateTitle: React.Dispatch<React.SetStateAction<string>>;
  homeContainerRef: React.RefObject<HTMLDivElement | null>;
}
