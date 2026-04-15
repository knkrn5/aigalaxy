import { redirect } from "react-router";
import { globalAxios } from "../../api/axios";

const BACKEND_URL = import.meta.env.VITE_SERVER_URL || "";


export async function authLoader(onFailPath: string) {
  const res = await fetch(`${BACKEND_URL}/auth/is-authenticated`, {
    credentials: "include",
  });

  // if (res.status === 401) {
  //   throw redirect("/login");
  // }

  if (!res.ok) {
    throw redirect(onFailPath);
  }

  // Handle potentially non-JSON responses gracefully
  // const contentType = res.headers.get("content-type");
  // console.log("content type", contentType);
  // if (contentType && contentType.includes("application/json")) {
  return res.json();
  // }

  // return null;
}

// export async function authLoader() {
//   const res = await globalAxios.get("/auth/is-authenticated");

//   // if (res.status === 401) {
//   //   throw redirect("/login");
//   // }

//   return null;
// }
