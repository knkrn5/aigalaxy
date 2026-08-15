import { globalAxios } from "./axiosInterceptor";
import { errorHandler } from "../utils/errorHandler";

export async function removeUserAllSessions(userId: string) {
  try {
    const res = await globalAxios.delete("/admin/remove-session", {
      data: { userId },
    });

    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to remove user sessions");
  }
}

export async function adminDeleteUser(userId: string) {
  try {
    const res = await globalAxios.delete(`/admin/delete-user/${userId}`);

    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to delete user");
  }
}
