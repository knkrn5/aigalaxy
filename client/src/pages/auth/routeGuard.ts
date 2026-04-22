import { redirect } from "react-router";
import { globalAxios } from "../../api/axios";
import { useAppSelector } from "../../stores/storeHook";
import { store } from "../../stores/store";
import { clearUserInfo } from "../../stores/slices/userSlice";

const BACKEND_URL = import.meta.env.VITE_SERVER_URL || "";

export async function routeGuard(type: "protected" | "public" | "mixed", redirectTo: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/auth/is-authenticated`, {
      credentials: "include",
    });

    const isTokenExpired = res.headers.get("x-token-expired") === "true";
    const data = await res.json();

    console.log("res from routeGuard", data);
    console.log("token expiration from routegrard", isTokenExpired);

    // const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

    // const { user } = store.getState();

    // if (type === "protected" && !user.isAuthenticated) throw redirect(redirectTo);

    // if (type === "auth" && user.isAuthenticated) throw redirect(redirectTo);

    // if (!isAuthenticated) {
    //   throw redirect(onFailPath);
    // }

    // if (res.status === 401) {
    //   throw redirect("/login");
    // }

    // if (isTokenExpired) {
    //   // store.dispatch(clearUserInfo());
    //   throw redirect("/");
    // }

    if (type === "mixed" && data !== "guestUser" && data !== "authenticated") {
      throw redirect(redirectTo);
    }

    if (type === "public" && data === "authenticated") {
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
    console.error("Error in routeGuard:", err);
    // throw redirect(redirectTo);
  }
}
