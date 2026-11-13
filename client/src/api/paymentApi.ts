import type { SimpleApiResult } from "../types/index.ts";
import { errorHandler } from "../utils/errorHandler.ts";
import { paymentHandler } from "../utils/razorpayUi.tsx";
import { globalAxios } from "./axiosInterceptor.ts"


export async function createSub(planName: string): Promise<SimpleApiResult> {
  try {
    const res = await globalAxios.post("/pg/create-sub", {
      planName
    });

    return { success: true, message: res.data };
  } catch (err) {
    return errorHandler(err, "Failed to create subscription");
  }
}
