import { ApiResponse } from "../dtos/apiResponse.js";
import { deleteSpecificUserAllSessions } from "../managers/userSessionManager.js";
import { getAllSessions } from "../middlewares/sessionMiddleware/validateSession.js";
import { userModel } from "../models/userModel.js";

export class AdminService {
  private constructor() {}

  static async getAllLoginedInUsers(): Promise<ApiResponse> {
    const sessions = getAllSessions();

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
    const actionResult = await canPerformAction(currentUserRole, userId);
    console.log("action res", actionResult);
    if (!actionResult.success) {
      return actionResult;
    }
    deleteSpecificUserAllSessions(userId);
    return new ApiResponse(200, true, "User sessions removed successfully", null);
  }

  static async deleteUser(userId: string): Promise<ApiResponse> {
    const user = await userModel.findByIdAndDelete(userId);
    if (!user) {
      return new ApiResponse(404, false, "User not found", null);
    }

    deleteSpecificUserAllSessions(userId);
    return new ApiResponse(200, true, "User deleted successfully", null);
  }
}

const canPerformAction = async (currentUserRole: string, targetUserId: string): Promise<ApiResponse> => {
  const user = await userModel.findById(targetUserId).lean();

  if (!user) {
    return new ApiResponse(404, false, "User not found", null);
  }

  const targetUserRole = user.role;
  const hierarchy = ["user", "manager", "admin"];

  const currentRank = hierarchy.indexOf(currentUserRole.toLowerCase());
  const targetRank = hierarchy.indexOf(targetUserRole.toLowerCase());

  if (currentRank === -1 || targetRank === -1) {
    return new ApiResponse(400, false, "Invalid user role", null);
  }

  const canPerformAction = currentRank >= targetRank;
  if (canPerformAction) {
    return new ApiResponse(200, true, "Action permitted", null);
  } else {
    return new ApiResponse(403, false, "Action not permitted", null);
  }
};
