import { ApiResponse } from "../dtos/apiResponse.js";
import { sessions } from "../middlewares/session.js";
import { userModel } from "../models/user.model.js";

export class AccountService {
  static async getAccountDetails(sessionId: string): Promise<ApiResponse> {
    if (!sessionId) {
      return new ApiResponse(401, false, "Unauthorized", null);
    }

    console.log("sessionid: ", sessionId);
    console.log("sessions data", sessions);

    const sessionData = sessions.find((s) => s[sessionId])?.[sessionId];

    console.log("specific session data", sessionData);

    if (!sessionData) {
      return new ApiResponse(401, false, "Unauthorized session data not found", null);
    }

    if (parseInt(sessionData.exp, 16) <= Math.floor(Date.now() / 1000)) {
      return new ApiResponse(401, false, "Session expired", null);
    }

    const data = await userModel.findOne({ email: sessionData.email });

    return new ApiResponse(200, true, "Account details retrieved successfully", { email: sessionData.email, data });
  }
}
