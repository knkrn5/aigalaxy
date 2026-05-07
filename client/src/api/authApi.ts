import { globalAxios } from "./axios";

export async function handleLogout() {
  try {
    const res = await globalAxios.post("/auth/logout");

    console.log("logout", res.data);
  } catch (err) {
    console.error("Logout failed", err);
  }
}

export async function handleLogoutAll() {
  try {
    const res = await globalAxios.post("/auth/logout-all");

    console.log("logout-all", res.data);
  } catch (err) {
    console.error("Logout failed", err);
  }
}
