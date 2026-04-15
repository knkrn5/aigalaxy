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
    // Example: assuming this response contains user profile
    const data = response.data;

    console.log("response header", response.headers);
    const isLoginSuccess = response.headers?.["x-login-success"] === "true";

    if (isLoginSuccess) {
      // Base axios won't trigger globalAxios interceptors
      const profileRes = await globalAxios.get("/account/profile", {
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
    const tokenExpired = headers?.["x-token-expired"];

    console.log("Token expired reason from backend:", tokenExpired);

    if (axios.isAxiosError(error) && error.response?.status === 401) {
      store.dispatch(clearUserInfo());
    }

    return Promise.reject(error);
  },
);
