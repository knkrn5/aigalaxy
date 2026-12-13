import { plansLimit } from "../configs/plansConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { usageModel } from "../models/usageModel.js";
import type { SubscriptionTypes } from "../models/userModel.js";
import type { ClientSession, Types } from "mongoose";

export class UsageManager {
  private constructor() { }


  public static async upsertUserUsage(
    userId: string | Types.ObjectId,
    planName: SubscriptionTypes,
    session: ClientSession,
  ) {
    const planLimit = plansLimit[planName];
    if (!planLimit) {
      throw new Error("Guest plan limits are not configured");
    }

    await usageModel.findOneAndUpdate(
      { userId },
      {
        $set: {
          maxRequests: planLimit.maxRequests,
          maxTokens: planLimit.maxTokens,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true, session },
    );

    return new ApiResponse(200, true, "Usage model created successfully", null);

  }


  public static async resetUserUsage(userId: string | Types.ObjectId, planName: SubscriptionTypes) {
    const planLimit = plansLimit[planName];
    if (!planLimit) {
      console.warn(`No limits configured for plan "${planName}"; resetting usage counters only`);
    }

    await usageModel.findOneAndUpdate(
      { userId },
      {
        $set: {
          requestUsed: 0,
          tokensUsed: 0,
          ...(planLimit
            ? { maxRequests: planLimit.maxRequests, maxTokens: planLimit.maxTokens }
            : {}),
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );

    return new ApiResponse(200, true, "Usage reset successfully", null);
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
