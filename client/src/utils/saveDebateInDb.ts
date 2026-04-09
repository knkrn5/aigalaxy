import { globalAxios } from "../api/axios";
import type { Message } from "../types";

export async function saveDebateTitle(userId: string, debateId: string, title: string) {
  try {
    const res = await globalAxios.post("/debate/save-title", { userId, debateId, title });
    console.log("Debate title saved:", res.data);
  } catch (err) {
    console.log("Error saving debate title:", err);
  }
}

export async function saveMessages(userId: string, debateId: string, message: Message) {
  try {
    const res = await globalAxios.post("/debate/save-messages", { userId, debateId, message });
    console.log("Messages saved:", res.data);
  } catch (err) {
    console.log("Error saving messages:", err);
  }
}

