import axios from "axios";
import { store } from "../stores/store";
import { clearUserInfo } from "../stores/slices/userSlice";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

export const globalAxios = axios.create({
  baseURL: SERVER_URL,
  withCredentials: true,
});

// globalAxios.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (axios.isAxiosError(error) && error.response?.status === 401) {
//       store.dispatch(clearUserInfo());
//     }

//     return Promise.reject(error);
//   },
// );