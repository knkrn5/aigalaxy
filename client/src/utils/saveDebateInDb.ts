import { globalAxios } from "../api/axios";
import type { Message } from "../types";

export async function saveDebateTitle(debateId: string, debateTitle: string) {
  try {
    const res = await globalAxios.post("/debate/save-title", { debateId, debateTitle }, { withCredentials: true });
    console.log("Debate title saved:", res.data);
  } catch (err) {
    console.log("Error saving debate title:", err);
  }
}

export async function saveDebateMsgs(debateId: string, debateMsgs: Message) {
  try {
    const res = await globalAxios.post("/debate/save-msg", { debateId, debateMsgs }, { withCredentials: true });
    console.log("Messages saved:", res.data);
  } catch (err) {
    console.log("Error saving messages:", err);
  }
}
