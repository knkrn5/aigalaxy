import { ApiResponse } from "../dtos/apiResponse.js";
import { roleRank } from "../middlewares/authMiddlewares.js";
import { userModel } from "../models/userModel.js";
import  type{ RoleType } from "../types/index.js";

export const getUser = async (userId: string): Promise<ApiResponse> => {
  if (!userId) {
    return new ApiResponse(400, false, "User ID is required", null);
  }

  const user = await userModel.findById(userId);
  if (!user) {
    return new ApiResponse(404, false, "User not found", null);
  }

  return new ApiResponse(200, true, "User validated successfully", user);
};

export const validateUserAccountStatus = async (userId: string): Promise<ApiResponse> => {
  const res = await getUser(userId);
  if (!res.success) {
    return res;
  }

  const user = res.data;
  switch (user.accountStatus) {
    case "active":
      return new ApiResponse(200, true, "User validated successfully", res.data);
    case "deactivated":
      return new ApiResponse(403, false, "User account is deactivated", null);
    case "suspended":
      return new ApiResponse(403, false, "User account is suspended, Contact support", null);
    case "deleted":
      return new ApiResponse(403, false, "User account is deleted", null);
    default:
      return new ApiResponse(200, true, "Old user with no account status", null);
  }
};

export const validateRoleAction = async (currentUserRole: RoleType, targetUserId: string): Promise<ApiResponse> => {
  const user = await userModel.findById(targetUserId).lean();

  if (!user) {
    return new ApiResponse(404, false, "User not found", null);
  }

  const targetUserRole = user.role as RoleType;

  const currentRank = roleRank[currentUserRole];
  const targetRank = roleRank[targetUserRole];

  if (!currentRank || !targetRank) {
    return new ApiResponse(400, false, "Invalid user role", null);
  }

  const canPerformAction = currentRank >= targetRank;
  if (canPerformAction) {
    return new ApiResponse(200, true, "Action permitted", null);
  } else {
    return new ApiResponse(403, false, "Action not permitted", null);
  }
};
