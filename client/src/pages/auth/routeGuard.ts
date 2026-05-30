import { redirect } from "react-router";
import { globalAxios } from "../../api/axios";
import { useAppSelector } from "../../stores/storeHook";
import { store } from "../../stores/store";

const BACKEND_URL = import.meta.env.VITE_SERVER_URL || "";

export async function routeGuard(allowedAuthType: string[], redirectTo: string) {
  try {
    await globalAxios.get("/auth/is-authenticated", {
      validateStatus: () => true,
    });

    const userType = store.getState().user.userType;
    console.log("user type from route", userType);

    if (!allowedAuthType.includes(userType)) {
      throw redirect(redirectTo);
    }

    return null;
  } catch (err) {
    //Re-throw react-router redirect responses so they can be handled by the router
    if (err instanceof Response && err.status >= 300 && err.status < 400) {
      throw err;
    }

    console.error("Error in routeGuard:", err);
    // throw redirect("/login");
  }
}
