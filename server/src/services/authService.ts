import { ApiResponse } from "../dtos/apiResponse.js";
import { userModel } from "../models/userModel.js";
import { debateModel, debateTitleModel } from "../models/debateModel.js";
import mongoose, { Types } from "mongoose";
import { guestSessionModel } from "../models/guestSessionModel.js";
import {
  getUserSessions,
  manageUserSessions,
  deleteUserSession,
  deleteUserAllSessions,
} from "../managers/userSessionManager.js";
import { EmailService } from "./emailService.js";
import { validateUserAccountStatus } from "../utils/userAndRoleValidator.js";
import { SessionManager } from "../managers/sessionManager.js";
import { redisClient } from "../clients/redisClient.js";
import type { RegisterUserData, LoginData } from "../types/index.js";
import { EnvConfig } from "../configs/envConfigs.js";
import { randomInt } from "node:crypto";
import { UsageManager } from "../managers/usageManager.js";

export class AuthService {
  private constructor() { }

  static async sendOtpEmail(email: string, otpFor: string): Promise<ApiResponse> {
    const otp = randomInt(100000, 1000000);

    console.log("opt for testing", otp);

    const emailData = {
      emailType: "otp",
      otp,
      otpFor,
    } as const;

    const emailResult = await EmailService.sendEmail(email, emailData);
    if (!emailResult.success) {
      return new ApiResponse(500, false, "Failed to send OTP email", null);
    }

    await redisClient.setEx(`otp:${email}`, 300, otp.toString());
    return new ApiResponse(200, true, "OTP email sent successfully", null);
  }

  static async verifyEmailOtp(email: string, enteredOtp: string): Promise<ApiResponse> {
    const storedOtp = await redisClient.get(`otp:${email}`);
    if (!storedOtp) {
      return new ApiResponse(404, false, "OTP expired, please resend", null);
    }

    if (storedOtp === enteredOtp) {
      return new ApiResponse(200, true, "OTP verified successfully", null);
    }

    return new ApiResponse(401, false, "Invalid OTP", null);
  }

  static async register(userdata: RegisterUserData, oldSessionId: string, deviceFp: string): Promise<ApiResponse> {
    let userToCreate: {
      firstName: string;
      lastName: string | null;
      email: string;
      password: string | null;
      oauth?: { googleId: string | null };
    };

    if (userdata.oauth) {
      const { oauth: _oauth, oauths, ...oauthUserData } = userdata;
      userToCreate = { ...oauthUserData, oauth: oauths };
    } else {
      const { oauth: _oauth, otp, ...credentialUserData } = userdata;
      const verifyEmailOtpRes = await this.verifyEmailOtp(credentialUserData.email, otp);
      if (!verifyEmailOtpRes.success) {
        return verifyEmailOtpRes;
      }

      userToCreate = credentialUserData;
    }

    const sessionData = await SessionManager.getSession(oldSessionId);
    const userId = sessionData?.userId ? sessionData.userId : new Types.ObjectId();

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const [data] = await userModel.create([{ ...userToCreate, _id: userId }], { session });
      if (!data) {
        throw new Error("User creation did not return a user document");
      }
      await guestSessionModel.deleteOne({ userId }, { session });
      await UsageManager.upsertUserUsage(userId, "free", session);

      await session.commitTransaction();
      await redisClient.del(`otp:${userToCreate.email}`);


      const newSessionId = await manageUserSessions(data._id.toString(), data.role, deviceFp, data.plan);

      EmailService.sendEmail(userToCreate.email, {
        emailType: "welcome",
        firstName: userToCreate.firstName,
      });
      return new ApiResponse(200, true, "User registered successfully", newSessionId);
    } catch (err) {
      await session.abortTransaction();
      throw err;
    } finally {
      session.endSession();
    }
  }

  /* public static async userSessionsCheck(userId: string): Promise<ApiResponse> {
    const sessions = await getUserSessions(userId);

    const hasReachedMaxSessions = sessions.length >= EnvConfig.envs.MAX_SESSIONS_PER_USER;

    return new ApiResponse(
      200,
      true,
      "User sessions retrieved successfully",
      hasReachedMaxSessions ? "maxSessionsReached" : "sessionsAvailable",
    );
  } */

  static async login(LoginCredential: LoginData, oldSessionId: string, deviceFp: string): Promise<ApiResponse> {
    const user = await userModel.findOne({ email: LoginCredential.email });

    if (!user) {
      return new ApiResponse(401, false, "Invalid email or password", null);
    }

    if (!LoginCredential.oauth) {
      if (!user.password) {
        return new ApiResponse(401, false, "Incorrect Sign In Method", null);
      }

      const hasPasswordMatched = await user.comparePassword(LoginCredential.password);
      if (!hasPasswordMatched) {
        return new ApiResponse(401, false, "Invalid email or password", null);
      }
    }

    const accountStatusRes = await validateUserAccountStatus(user._id.toString());
    if (!accountStatusRes.success) {
      return accountStatusRes;
    }

    if (oldSessionId) {
      const sessionData = await SessionManager.getSession(oldSessionId);

      if (sessionData?.userId) {
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
          await debateTitleModel.updateMany({ userId: sessionData.userId }, { userId: user.id }, { session });
          await debateModel.updateMany({ userId: sessionData.userId }, { userId: user.id }, { session });
          await guestSessionModel.deleteOne({ userId: sessionData.userId }, { session });

          await session.commitTransaction();
        } catch (err) {
          await session.abortTransaction();
          throw err;
        } finally {
          session.endSession();
        }
      }

      await SessionManager.deleteSession(oldSessionId);
      // return new ApiResponse(401, false, "Already logged in", oldSessionId);
    }

    const newSessionId = await manageUserSessions(user.id, user.role, deviceFp, user.plan);
    return new ApiResponse(200, true, "login successfull", newSessionId);
  }


  static async logout(userId: string, sessionId?: string): Promise<ApiResponse> {
    if (sessionId) {
      await deleteUserSession(userId, sessionId);
      return new ApiResponse(200, true, "Logout successful", null);
    }

    await deleteUserAllSessions(userId);
    return new ApiResponse(200, true, "All sessions logged out successfully", null);
  }

  static async resetPassword(email: string, enteredOtp: string, newPassword: string): Promise<ApiResponse> {
    const res = await this.verifyEmailOtp(email, enteredOtp);
    if (!res.success) {
      return res;
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return new ApiResponse(404, false, "User not found, Please sign up", null);
    }

    const hasPasswordMatched = await user.comparePassword(newPassword);
    if (hasPasswordMatched) {
      return new ApiResponse(400, false, "New password cannot be the same as the old password", null);
    }

    await redisClient.del(`otp:${email}`);
    user.password = newPassword;
    await user.save();

    return new ApiResponse(200, true, "Password reset successful", null);
  }

  static async isAuthenticated(): Promise<ApiResponse> {
    // const sessionData = getSession(sessionId);
    // if (sessionData?.isGuest) {
    //   return new ApiResponse(200, true, "User is a guest", "guestUser");
    // }

    return new ApiResponse(200, true, "User is authenticated", "authenticated");
  }
}
