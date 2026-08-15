import { redirect } from "react-router";
import { globalAxios } from "../../api/axiosInterceptor";
import { useAppSelector } from "../../stores/storeHook";
import { store } from "../../stores/store";
import { clearUserInfo } from "../../stores/slices/userSlice";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_SERVER_URL || "";

export async function mainloader() {
  try {
    // const res = await fetch(`${BACKEND_URL}/auth/is-authenticated`, {
    //   credentials: "include",
    // });

    // const res = await globalAxios.get("/auth/is-authenticated", {
    //   withCredentials: true,
    // });

    await globalAxios.get("/auth/is-authenticated", {
    //   validateStatus: () => true,
    });

    return null;
  } catch (err) {
    //Re-throw react-router redirect responses so they can be handled by the router
    if (err instanceof Response && err.status >= 300 && err.status < 400) {
      throw err;
    }


    console.error("Error in mainloader:", err);
    // throw err;
  }
}
