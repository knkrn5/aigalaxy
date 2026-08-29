import { globalAxios } from "./axiosInterceptor";
import type { Message, SimpleApiResult } from "../types";
import { errorHandler } from "../utils/errorHandler";

export async function saveDebateTitle(debateId: string, debateTitle: string) {
  try {
    const res = await globalAxios.post("/debate/save-title", { debateId, debateTitle }, { withCredentials: true });
    console.log("Debate title saved:", res.data);
  } catch (err) {
    console.log("Error saving debate title:", err);
  }
}

export async function saveDebateMsgs(debateId: string, debateMsg: Message) {
  try {
    const res = await globalAxios.post("/debate/save-msg", { debateId, debateMsg }, { withCredentials: true });
    console.log("Messages saved:", res.data);
  } catch (err) {
    console.log("Error saving messages:", err);
  }
}

export async function getDebateTitle(debateId: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.get(`/debate/title/${debateId}`, { withCredentials: true });
    console.log("Debate title retrieved:", res.data);
    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Error retrieving debate title");
  }
}

export async function getDebateTitles(): Promise<any[]> {
  try {
    const res = await globalAxios.get("/debate/titles", { withCredentials: true });
    return res.data;
  } catch (err) {
    console.log("Error retrieving debates titles:", err);
    return [];
  }
}

export async function getDebateMsgs(debateId: string): Promise<any[]> {
  try {
    const res = await globalAxios.get(`/debate/msgs/${debateId}`, { withCredentials: true });
    console.log("Messages retrieved:", res.data);
    return res.data;
  } catch (err) {
    console.log("Error retrieving messages:", err);
    return [];
  }
}

export async function deleteDebate(debateId: string): Promise<void> {
  try {
    const res = await globalAxios.delete(`/debate/${debateId}`, { withCredentials: true });
    console.log("Debate deleted:", res.data);
  } catch (err) {
    console.log("Error deleting debate:", err);
  }
}
