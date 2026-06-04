import { ApiResponse } from "../dtos/apiResponse.js";
import { deleteSpecificUserAllSessions } from "../managers/userSessionManager.js";
// import { getAllSessions } from "../middlewares/sessionMiddleware/validateSession.js";
import { userModel } from "../models/userModel.js";
import { validateRoleAction } from "../utils/userAndRolevalidator.js";
import { AccountService } from "./accountService.js";


export class AdminService {
  private constructor() {}

  static async getAllLoginedInUsers(): Promise<ApiResponse> {
    // const sessions = getAllSessions();

    const sessions = [{
      userId: "64b8c9f1e1d3c2a1b2c3d4e",
      sessionId: "abc123",
      role: "user",
      exp: 1710000000,
    }]

    const userIds = sessions.map((session) => session.userId);
    const users = await userModel
      .find({ _id: { $in: userIds } })
      .select("firstName lastName email avatar _id")
      .lean();
    const usersWithSession = users.map((user) => {
      const session = sessions.find((s) => s.userId === user._id.toString());
      return {
        ...user,
        sessionId: session ? session.sessionId : null,
      };
    });

    return new ApiResponse(200, true, "Successfully retrieved logged-in users", usersWithSession);
  }

  static async removeUserSession(currentUserRole: string, userId: string): Promise<ApiResponse> {
    const actionResult = await validateRoleAction(currentUserRole, userId);
    if (!actionResult.success) {
      return actionResult;
    }
    deleteSpecificUserAllSessions(userId);
    return new ApiResponse(200, true, "User sessions removed successfully", null);
  }

  static async suspendUser(userId: string): Promise<ApiResponse> {
    // const res = await AccountService.deleteUser(userId);
    const res = await AccountService.softDeleteUser(userId);
    return res;
  }
}


