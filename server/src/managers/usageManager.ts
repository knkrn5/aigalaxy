import { plansLimit } from "../configs/plansConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { usageModel } from "../models/usageModel.js";
import type { SubscriptionTypes } from "../models/userModel.js"

export class UsageManager {
  private constructor() { }


  // public static async checkUsage() { }

  public static async initUserUsage(userId: string, planName: SubscriptionTypes) {
    const guestPlanLimit = plansLimit[planName];
    if (!guestPlanLimit) {
      throw new Error("Guest plan limits are not configured");
    }

    await usageModel.create(
      [
        {
          userId: userId,
          maxRequests: guestPlanLimit.maxRequests,
          maxTokens: guestPlanLimit.maxTokens,
        },
      ],
    );

    return new ApiResponse(200, true, "Usage model created successfully", null);

  }


  public static async updateUsage(userId: string, totalToken: number) {
    await usageModel.findOneAndUpdate(
      { userId: userId },
      {
        $inc: {
          requestUsed: 1,
          tokensUsed: totalToken,
        },
      },
      { upsert: true, returnDocument: "after" },
    );

    return new ApiResponse(200, true, "Usage updated successfully", null);
  }
}
