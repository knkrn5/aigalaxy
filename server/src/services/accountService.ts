import { ApiResponse } from "../dtos/apiResponse.js";
import { deleteSpecificUserAllSessions } from "../managers/userSessionManager.js";
import { userModel } from "../models/userModel.js";

export class AccountService {
  static async getuserProfile(userId: string): Promise<ApiResponse> {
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

  static async deleteUser(userId: string): Promise<ApiResponse> {
    const user = await userModel.findByIdAndDelete(userId);
    if (!user) {
      return new ApiResponse(404, false, "User not found", null);
    }

    deleteSpecificUserAllSessions(userId);
    return new ApiResponse(200, true, "User deleted successfully", null);
  }
}
