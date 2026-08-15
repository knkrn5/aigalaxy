import { redirect } from "react-router";
import { globalAxios } from "../../api/axiosInterceptor";
import { store } from "../../stores/store";

export async function routeGuard(allowedAuthType: string[], redirectTo: string) {
  try {
    console.log(store.getState().user.authType);

    if (store.getState().user.authType === "pending") {
      await globalAxios.get("/auth/is-authenticated", {
        validateStatus: () => true,
      });
    }

    const authType = store.getState().user.authType;

    if (!allowedAuthType.includes(authType)) {
      throw redirect(redirectTo);
    }

    return null;
  } catch (err) {
    //Re-throw react-router redirect responses so they can be handled by the router
    if (err instanceof Response && err.status >= 300 && err.status < 400) {
      throw err;
    }
  }
}
