import { ApiResponse } from "../dtos/apiResponse.js";
import { deleteSpecificUserAllSessions } from "../middlewares/sessionMiddleware/userSessionManager.js";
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

  static async removeUserSession(userId: string): Promise<ApiResponse> {
    deleteSpecificUserAllSessions(userId);
    return new ApiResponse(200, true, "User sessions removed successfully", null);
  }
}
