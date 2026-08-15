import { redirect } from "react-router";
import { globalAxios } from "../../api/axiosInterceptor";
import { store } from "../../stores/store";

export async function adminRouteGuard(allowedRoles: string[] = ["admin"]) {
  try {
    const userRole = store.getState().user.userRole;
    if (!allowedRoles.includes(userRole)) {
      throw redirect("/login");
    }

    return null;
  } catch (err) {
    //Re-throw react-router redirect responses so they can be handled by the router
    if (err instanceof Response && err.status >= 300 && err.status < 400) {
      throw err;
    }

    console.error("Error in adminRouteGuard:", err);
  }
}
