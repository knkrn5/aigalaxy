import { redirect } from "react-router";
import { globalAxios } from "../../api/axios";
import { useAppSelector } from "../../stores/storeHook";
import { store } from "../../stores/store";

const BACKEND_URL = import.meta.env.VITE_SERVER_URL || "";

export async function routeGuard(type: "protected" | "public" | "mixed", redirectTo: string) {
  try {
    const res = await fetch(`${BACKEND_URL}/auth/is-authenticated`, {
      credentials: "include",
    });

    // console.log("res from authenticaiton", await res.json());

    const data = await res.json();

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

    if (type === "mixed" && (data === "notAuthenticated")) {
      throw redirect(redirectTo);
    }

    if (type === "public" && (data === "authenticated")) {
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
