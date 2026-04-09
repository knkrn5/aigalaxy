import { ApiResponse } from "../dtos/apiResponse.js";
import { sessions } from "../middlewares/session.js";
import { userModel } from "../models/user.model.js";

export class AccountService {
  static async getAccountDetails(userId: string): Promise<ApiResponse> {
    if (!userId) {
      return new ApiResponse(401, false, "Unauthorized", null);
    }

    const data = await userModel.findById(userId);

    return new ApiResponse(200, true, "Account details retrieved successfully", data);
  }
}
