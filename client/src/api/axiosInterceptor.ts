import axios from "axios";
import { store } from "../stores/store";
import { clearUserInfo, setUserInfo, setAuthType } from "../stores/slices/userSlice";
import { deviceFp } from "../utils/deviceFpManager";
// import { getDeviceFingerprint } from "../utils/deviceFinterprintGenerator";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;
// let fingerprint: string = "";

export const globalAxios = axios.create({
  baseURL: SERVER_URL,
  withCredentials: true,
});

globalAxios.interceptors.request.use(async (config) => {
  /* const deviceId = localStorage.getItem("deviceId");
  if (deviceId) {
    config.headers["x-device-id"] = deviceId;
  } */

  // if (!fingerprint) {
  //   fingerprint = await getDeviceFingerprint();
  // }

  // const deviceFp = await getDeviceFp();
  if (deviceFp) config.headers["x-device-fp"] = deviceFp;
  return config;
});

globalAxios.interceptors.response.use(
  async (response) => {
    const authType = response.headers?.["x-auth-type"] as string | undefined;

    const deviceId = response.headers?.["x-device-fp"] as string | undefined;
    console.log("device id", deviceId);

    if (authType) {
      store.dispatch(setAuthType(authType));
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
            headers: {
              "x-device-fp": deviceFp,
            },
          })
          .then((profileRes) => {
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
