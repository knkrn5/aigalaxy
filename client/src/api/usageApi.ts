
import type { SimpleApiResult } from "../types/index.ts";
import { errorHandler } from "../utils/errorHandler.ts";
import { paymentHandler } from "../utils/razorpayUi.tsx";
import { globalAxios } from "./axiosInterceptor.ts"


export async function getUsage(): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.get("/usage");

    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to get usage data");
  }
}

