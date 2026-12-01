import { ApiResponse } from "../dtos/apiResponse.js";
import { usageModel } from "../models/usageModel.js";

export class UsageService {
  private constructor() { }

  public static async getUsage(userId: string): Promise<ApiResponse> {
    const usage = await usageModel
      .findOne({ userId })
      .select("requestUsed tokensUsed maxRequests maxTokens -_id");
    if (!usage) {
      return new ApiResponse(404, false, "usage not found", null);

    }

    return new ApiResponse(200, true, "usage data found", usage);
  }

}
