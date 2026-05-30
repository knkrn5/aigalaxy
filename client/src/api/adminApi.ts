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

export async function adminDeleteUser(userId: string) {
  try {
    const res = await globalAxios.delete(`/admin/delete-user/${userId}`);

    return { success: true, message: res.data };
  } catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response) {
        console.error("delete user failed", err.response.data);
        return { success: false, message: err.response.data };
      } else {
        console.error("delete user network error", err.message);
        return { success: false, message: err.message };
      }
    } else {
      console.error("delete user failed", err);
        return { success: false, message: "delete user failed" };
    }
  }
}
