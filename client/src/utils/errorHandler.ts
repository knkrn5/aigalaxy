import axios from "axios";
import type { SimpleApiResult } from "../types";

export function errorHandler(err: unknown, defaultMsg: string): SimpleApiResult {
  if (axios.isAxiosError(err)) {
    if (err.response) {
      console.error(defaultMsg, err.response.data);
      return { success: false, message: err.response.data };
    } else {
      console.error(defaultMsg, err.message);
      return { success: false, message: err.message };
    }
  }
  console.error(defaultMsg, err);
  return { success: false, message: defaultMsg };
}