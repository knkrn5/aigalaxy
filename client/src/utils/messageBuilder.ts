import type { Message, CurrentMsgState } from "../types";

export function createMessage(
  role: "user" | "assistant",
  name: string,
  fullMsg: CurrentMsgState,
  id?: string
): Message {
  return {
    id: id || (Date.now() + Math.random()).toString(),
    role,
    name,
    fullMsg,
    timestamp: new Date(),
  };
}

