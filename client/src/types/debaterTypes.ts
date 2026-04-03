import type { Dispatch, RefObject, SetStateAction } from "react";
import type { Models } from "./debateTypes";
import type { Message } from "./index";

export interface DebaterProps {
  SERVER_URL: string;
  debateHistory: Message[];
  debateId: string;
  debateTitle: string;
  setMessages: Dispatch<SetStateAction<Message[]>>;
  abortControllerRef: RefObject<AbortController | null>;
}