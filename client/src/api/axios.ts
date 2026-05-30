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
    const userType = response.headers?.["x-auth-type"] as string | undefined;
    console.log("user type from globe", userType);
    if (userType) {
      store.dispatch(setuserType(userType));
    }

    // const isGuestUser = response.headers?.["x-auth-type"] === "guest";
    const isAuthenticatedUser = response.headers?.["x-auth-type"] === "auth";
    const isUnauthenticatedUser = response.headers?.["x-auth-type"] === "unauth";

    const { email } = store.getState().user;

    if (isAuthenticatedUser) {
      if (!email) {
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
                authType: "auth",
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

    const isUnauthenticatedUser = headers?.["x-auth-type"] === "unauth";
    if (isUnauthenticatedUser) {
      store.dispatch(clearUserInfo());
    }

    return Promise.reject(error);
  },
);
