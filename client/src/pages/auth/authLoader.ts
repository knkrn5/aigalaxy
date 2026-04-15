import { redirect } from "react-router";


export async function authLoader() {
  const res = await fetch("/auth/is-authenticated", {
    credentials: "include",
  });

  if (res.status === 401) {
    throw redirect("/login");
  }

  return res.json();
}