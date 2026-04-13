import { ApiResponse } from "../dtos/apiResponse.js";
import { userModel } from "../models/user.model.js";

export class AccountService {
  static async getAccountDetails(userId: string): Promise<ApiResponse> {
    if (!userId) {
      return new ApiResponse(400, false, "User ID is required", null);
    }

    const data = await userModel.findById(userId).select("firstName lastName email");
    if (!data) {
      return new ApiResponse(404, false, "User not found", null);
    }

    return new ApiResponse(200, true, "Account details retrieved successfully", data);
  }
}
