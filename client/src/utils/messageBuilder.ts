import type { Message } from "../types";

export function createMessage(
  role: "user" | "assistant",
  name: string,
  content: string,
  id?: string
): Message {
  return {
    id: id || (Date.now() + Math.random()).toString(),
    role,
    name,
    content: content.trim(),
    timestamp: new Date(),
  };
}

