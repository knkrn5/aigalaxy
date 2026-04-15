import React from "react";
import { globalAxios } from "../../api/axios";

export default function Profile() {
  async function handleLogout() {
    try {
      const res = await globalAxios.get("/auth/logout");

      console.log(res.data);
    } catch (err) {
      console.error("Logout failed", err);
    }
  }

  return (
    <div className="absolute bottom-15 left-1 z-10 p-2 bg-red-500 rounded-2xl">
      <button className="init-button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
