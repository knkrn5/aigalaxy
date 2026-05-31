import mongoose from "mongoose";
import { ApiResponse } from "../dtos/apiResponse.js";
import { deleteSpecificUserAllSessions } from "../managers/userSessionManager.js";
import { debateModel, debateTitleModel } from "../models/debateModel.js";
import { userModel } from "../models/userModel.js";

export class AccountService {
  static async getUserProfile(userId: string): Promise<ApiResponse> {
    if (!userId) {
      return new ApiResponse(400, false, "User ID is required", null);
    }

    const data = await userModel.findById(userId).select("firstName lastName email avatar role -_id").lean();
    if (!data) {
      return new ApiResponse(404, false, "User not found", null);
    }

    return new ApiResponse(200, true, "Account details retrieved successfully", data);
  }

  static async update(userdata): Promise<ApiResponse> {
    /* const data = await userModel.findOneAndUpdate(
        { email: userdata.Email },
        { name: userdata.Name, password: userdata.Password },
        { returnDocument: 'after' }
      ); */

    const user = await userModel.findOne({ email: userdata.email });

    if (!user) return new ApiResponse(404, false, "User not found", null);

    // user.password = userdata.password;
    user.lastName = userdata.lastName;

    const doc = await user.save();
    return new ApiResponse(200, true, "User updated successfully", doc);
  }

  static async hardDeleteUser(userId: string): Promise<ApiResponse> {
    const session = await mongoose.startSession();

    try {
      session.startTransaction();

      const user = await userModel.findByIdAndDelete(userId, { session });

      if (!user) {
        await session.abortTransaction();
        return new ApiResponse(404, false, "User not found", null);
      }

      await debateModel.deleteMany({ userId }, { session });
      await debateTitleModel.deleteMany({ userId }, { session });

      await session.commitTransaction();
      deleteSpecificUserAllSessions(userId);

      return new ApiResponse(200, true, "User deleted successfully", null);
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      await session.endSession();
    }
  }

  static async softDeleteUser(userId: string): Promise<ApiResponse> {
    const user = await userModel.findByIdAndUpdate(
      userId,
      { accountStatus: "suspended" },
      { new: true, runValidators: true },
    );

    if (!user) {
      return new ApiResponse(404, false, "User not found", null);
    }

    return new ApiResponse(200, true, "User suspended successfully", null);
  }
}
