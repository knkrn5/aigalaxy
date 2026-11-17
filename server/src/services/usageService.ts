import { ApiResponse } from "../dtos/apiResponse.js";
import { usageModel } from "../models/usageModel.js";

export class UsageService {
  private constructor() { }

  public static async getUsage(userId: string): Promise<ApiResponse> {
    const usage = await usageModel
      .findOne({ userId })
      .select("aiRequestsCount tokensUsed");
    if (!usage) {
      return new ApiResponse(404, false, "usage not found", null);

    }

    return new ApiResponse(200, true, "usage data found", usage);
  }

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
