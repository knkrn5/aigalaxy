export interface FullMsgState {
    reasoning: string;
    content: string;
}

export interface Message {
    id: string;
    role: "user" | "assistant";
    name: string;
    fullMsg: FullMsgState;
    timestamp: Date;
}

export function createMessage(
  role: "user" | "assistant",
  name: string,
  fullMsg: FullMsgState,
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

