import axios from "axios";
import { store } from "../stores/store";
import { clearUserInfo, setUserInfo, setuserType } from "../stores/slices/userSlice";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export const globalAxios = axios.create({
  baseURL: SERVER_URL,
  withCredentials: true,
});

globalAxios.interceptors.response.use(
  async (response) => {
    // const isLoginSuccess = response.headers?.["x-login-success"] === "true";
    // const isLogoutSuccess = response.headers?.["x-logout-success"] === "true";

    // const isUserAuthenticated = response.headers?.["x-authenticated"] === "true";
    // const isTokenExpired = response.headers?.["x-token-expired"] === "true";

    const userType = response.headers?.["x-auth-type"] as string | undefined;
    console.log("user type from globe", userType);
    if (userType) {
      store.dispatch(setuserType(userType));
    }

    const isGuestUser = response.headers?.["x-auth-type"] === "guest";
    const isAuthenticatedUser = response.headers?.["x-auth-type"] === "auth";
    const isUnauthenticatedUser = response.headers?.["x-auth-type"] === "unauth";

    const { isUserAuthenticated: isAuthenticatedInStore } = store.getState().user;

    // const isGusetUser = response.headers?.["x-guest-user"] === "true";
    // const isGusetUser = response.data === "guestUser";
    // console.log("res in global", response.data);

    if (isAuthenticatedUser) {
      if (!isAuthenticatedInStore) {
        axios
          .get(`${SERVER_URL}/account/profile`, {
            withCredentials: true,
          })
          .then((profileRes) => {
            console.log("profile data", profileRes.data);
            store.dispatch(
              setUserInfo({
                firstName: profileRes.data.firstName || "",
                lastName: profileRes.data.lastName || "",
                email: profileRes.data.email || "",
                userRole: profileRes.data.role || "",
                isUserAuthenticated: true,
              }),
            );
          })
          .catch((err) => {
            console.error("Failed to fetch profile", err);
          });
      }
    }

    if (isUnauthenticatedUser) {
      store.dispatch(clearUserInfo());
    }

    return response;
  },

  (error) => {
    const status = error.response?.status;
    const headers = error.response?.headers;

    // const isTokenExpired = headers?.["x-token-expired"] === "true";

    const isUnauthenticatedUser = headers?.["x-auth-type"] === "unauth";
    if (isUnauthenticatedUser) {
      store.dispatch(clearUserInfo());
    }

    /*  if (axios.isAxiosError(error) && error.response?.status === 401) {
      store.dispatch(clearUserInfo());
    } */

    return Promise.reject(error);
  },
);
