import axios from "axios";
import { globalAxios } from "./axios";

export async function removeUserAllSessions(userId: string) {
  try {
    const res = await globalAxios.delete("/admin/remove-session", {
      data: { userId },
    });

    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("remove session failed", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("remove session network error", err.message);
        return { success: false, message: err.message };
      }
    } else {
      console.error("remove session failed", err);
        return { success: false, message: "remove session failed" };
    }
  }
}
