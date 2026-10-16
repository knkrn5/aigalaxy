import { ApiResponse } from "../dtos/apiResponse.js";
import { usageModel } from "../models/usageModel.js";

export class UsageService {
  private constructor() {}

  public static async updateUsage(userId: string, totalToken: number) {
    await usageModel.findOneAndUpdate(
      { userId: userId },
      {
        $inc: {
          aiRequestsCount: 1,
          tokensUsed: totalToken,
        },
      },
      { upsert: true, returnDocument: "after" },
    );

    return new ApiResponse(200, true, "Usage updated successfully", null);
  }
}
