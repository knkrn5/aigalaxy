import { redirect } from "react-router";
import { globalAxios } from "../../api/axios";
import { useAppSelector } from "../../stores/storeHook";
import { store } from "../../stores/store";

const BACKEND_URL = import.meta.env.VITE_SERVER_URL || "";

export async function routeGuard(type: "protected" | "auth", redirectTo: string) {
  const res = await fetch(`${BACKEND_URL}/auth/is-authenticated`, {
    credentials: "include",
  });

  // const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

  const { user } = store.getState();

  // if (type === "protected" && !user.isAuthenticated) throw redirect(redirectTo);

  // if (type === "auth" && user.isAuthenticated) throw redirect(redirectTo);

  // if (!isAuthenticated) {
  //   throw redirect(onFailPath);
  // }

  // if (res.status === 401) {
  //   throw redirect("/login");
  // }

  if (type === "protected" && !res.ok) {
    throw redirect(redirectTo);
  }

  if (type === "auth" && res.ok) {
    throw redirect(redirectTo);
  }

  // Handle potentially non-JSON responses gracefully
  // const contentType = res.headers.get("content-type");
  // console.log("content type", contentType);
  // if (contentType && contentType.includes("application/json")) {
  // return res.json();
  // }

  return null;
}

// export async function authLoader() {
//   const res = await globalAxios.get("/auth/is-authenticated");

//   // if (res.status === 401) {
//   //   throw redirect("/login");
//   // }

//   return null;
// }
