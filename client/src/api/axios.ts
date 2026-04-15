import axios from "axios";
import { store } from "../stores/store";
import { clearUserInfo, setUserInfo } from "../stores/slices/userSlice";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export const globalAxios = axios.create({
  baseURL: SERVER_URL,
  withCredentials: true,
});

globalAxios.interceptors.response.use(
  async (response) => {
    console.log("response header", response.headers);
    const isLoginSuccess = response.headers?.["x-login-success"] === "true";

    const isLogoutSuccess = response.headers?.["x-logout-success"] === "true";

    try {
      if (isLoginSuccess) {
        // Base axios won't trigger globalAxios interceptors
        const profileRes = await axios.get(`${SERVER_URL}/account/profile`, {
          withCredentials: true,
        });

        store.dispatch(
          setUserInfo({
            firstName: profileRes.data.firstName || "",
            lastName: profileRes.data.lastName || "",
            email: profileRes.data.email || "",
          }),
        );
      }

      if (isLogoutSuccess) {
        store.dispatch(clearUserInfo());
      }
    } catch (err) {
      console.error("Failed to fetch user profile after login:", err);

      // Optional: If fetching the profile is strictly required for a valid login state,
      // you might want to dispatch clearUserInfo() so the app knows the user isn't fully loaded.
      // store.dispatch(clearUserInfo());
    }

    // if (data?.firstName || data?.email) {
    //   store.dispatch(
    //     setUserInfo({
    //       firstName: data.firstName || "",
    //       lastName: data.lastName || "",
    //       email: data.email || "",
    //     }),
    //   );
    // }

    return response;
  },
  (error) => {
    const status = error.response?.status;
    const headers = error.response?.headers;

    console.log(headers);

    // Example: read a specific header
    const tokenExpired = headers?.["x-token-expired"] === "true";

    console.log("Token expired reason from backend:", tokenExpired);

    if (tokenExpired) {
      store.dispatch(clearUserInfo());
    }

    /*  if (axios.isAxiosError(error) && error.response?.status === 401) {
      store.dispatch(clearUserInfo());
    } */

    return Promise.reject(error);
  },
);
