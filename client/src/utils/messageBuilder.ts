import type { Message } from "../types";

export function createMessage(
  content: string,
  role: "user" | "assistant",
  id?: string
): Message {
  return {
    id: id || (Date.now() + Math.random()).toString(),
    role,
    content: content.trim(),
    timestamp: new Date(),
  };
}

