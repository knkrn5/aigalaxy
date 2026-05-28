import { redirect } from "react-router";
import { globalAxios } from "../../api/axios";
import { useAppSelector } from "../../stores/storeHook";
import { store } from "../../stores/store";
import { clearUserInfo } from "../../stores/slices/userSlice";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_SERVER_URL || "";

export async function routeGuard(type: "protected" | "public" | "mixed", redirectTo: string) {
  try {
    // const res = await fetch(`${BACKEND_URL}/auth/is-authenticated`, {
    //   credentials: "include",
    // });

    // const res = await globalAxios.get("/auth/is-authenticated", {
    //   withCredentials: true,
    // });

    // const userType = store.getState().user.userType;
    // console.log("user type in route guard", userType);

    // if (!userType) {
      await globalAxios.get("/auth/is-authenticated", {
        validateStatus: () => true,
      });
    // }

    const userType = store.getState().user.userType;


    // const isTokenExpired = res.headers.get("x-token-expired") === "true";
    // const data = await res.data;
    // console.log("res from routeGuard", data);

    /*  if (type === "mixed" && data !== "guestUser" && data !== "authenticated") {
      throw redirect(redirectTo);
    }

    if (type === "public" && data === "authenticated") {
      throw redirect(redirectTo);
    } */

    if (type === "mixed" && userType !== "guestUser" && userType !== "authenticatedUser") {
      throw redirect(redirectTo);
    }

    if (type === "public" && userType === "authenticatedUser") {
      throw redirect(redirectTo);
    }

    // Handle potentially non-JSON responses gracefully
    // const contentType = res.headers.get("content-type");
    // console.log("content type", contentType);
    // if (contentType && contentType.includes("application/json")) {
    // return res.json();
    // }

    return null;
  } catch (err) {
    //Re-throw react-router redirect responses so they can be handled by the router
    if (err instanceof Response && err.status >= 300 && err.status < 400) {
      throw err;
    }

    /* if (axios.isAxiosError(err)) {
      if (err.response?.status === 401) {
        // User is not authenticated, redirect them
        throw redirect(redirectTo);
        // throw err
      }
    }

    console.error("Error in routeGuard:", err);
    throw redirect(redirectTo); */

    console.error("Error in routeGuard:", err);
    // throw redirect("/login");
  }
}
