import { ApiResponse } from "../dtos/apiResponse.js";
import { type SessionDatatype, sessionsData } from "../middlewares/sessionMiddleware/session.js";
import { userModel } from "../models/userModel.js";
import { createSession, getSession, deleteSession } from "../middlewares/sessionMiddleware/session.js";
import { debateModel, debateTitleModel } from "../models/debateModel.js";
import mongoose, { Types } from "mongoose";
import { sessionModel } from "../models/sessionModel.js";
import {
  getUserSessions,
  manageUserSessions,
  deleteUserSession,
  deleteAllUserSessions,
} from "../middlewares/sessionMiddleware/userSessions.js";
import { EmailService } from "./emailService.js";

const otpData = new Map<string, string>();

export class AuthService {
  private constructor() {}

  static async sendOtpEmail(email: string, otpFor: string): Promise<ApiResponse> {
    const otp = Math.floor(100000 + Math.random() * 900000);

    console.log("logging otp for testing", otp);

    const emailData = {
      emailType: "otp",
      otp,
      otpFor,
    } as const;

    const emailResult = await EmailService.sendEmail(email, emailData);

    if (!emailResult.success) {
      return new ApiResponse(500, false, "Failed to send OTP email", null);
    }

    otpData.set(email, otp.toString());
    return new ApiResponse(200, true, "OTP email sent successfully", null);
  }

  static async verifyEmailOtp(email: string, enteredOtp: string): Promise<ApiResponse> {
    const storedOtp = otpData.get(email);

    if (!storedOtp) {
      return new ApiResponse(404, false, "OTP expired, please resend", null);
    }

    if (storedOtp === enteredOtp) {
      // otpData.delete(email);
      return new ApiResponse(200, true, "OTP verified successfully", null);
    }

    return new ApiResponse(401, false, "Invalid OTP", null);
  }

  static async register(userdata: any, isOauth: boolean, oldSessionId: string) {
    const { otp, ...restUserData } = userdata;

    if (!isOauth) {
      const res = await this.verifyEmailOtp(restUserData.email, otp);
      if (!res.success) {
        return res;
      }
    }

    const sessionData = getSession(oldSessionId);
    const userId = sessionData?.userId ? sessionData.userId : new Types.ObjectId();

    // if (sessionData?.userId) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const [data] = await userModel.create([{ ...restUserData, _id: userId }], { session });
      await sessionModel.deleteOne({ userId }, { session });

      await session.commitTransaction();
      otpData.delete(restUserData.email);

      const newSessionData: SessionDatatype = {
        userId: userId.toString(),
        isGuestUser: false,
        exp: Math.floor(Date.now() / 1000 + 60 * 60),
      };
      const newSessionId = crypto.randomUUID();
      manageUserSessions(userId.toString(), newSessionId, newSessionData);

      return new ApiResponse(200, true, "User registered successfully", newSessionId);
    } catch (err) {
      await session.abortTransaction();
      throw err;
    } finally {
      session.endSession();
    }
    // }

    // const data = await userModel.create({ ...restUserData, _id: userId });
    // otpData.delete(restUserData.email);
    // return new ApiResponse(200, true, "User registered successfully", data);
  }

  static async login(email: string, password: string, isOauth: boolean, oldSessionId: string): Promise<ApiResponse> {
    const user = await userModel.findOne({ email });

    if (!user) {
      return new ApiResponse(401, false, "Invalid email or password", null);
    }

    if (!isOauth) {
      const match = await user.comparePassword(password);
      if (!match) {
        return new ApiResponse(401, false, "Invalid  password", null);
      }
    }

    if (oldSessionId) {
      const sessionData = getSession(oldSessionId);

      if (sessionData?.userId) {
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
          await debateTitleModel.updateMany({ userId: sessionData.userId }, { userId: user.id }, { session });
          await debateModel.updateMany({ userId: sessionData.userId }, { userId: user.id }, { session });
          await sessionModel.deleteOne({ userId: sessionData.userId }, { session });

          await session.commitTransaction();
        } catch (err) {
          await session.abortTransaction();
          throw err;
        } finally {
          session.endSession();
        }
      }

      deleteSession(oldSessionId);
      // return new ApiResponse(401, false, "Already logged in", oldSessionId);
    }

    const newSessionData: SessionDatatype = {
      userId: user.id,
      isGuestUser: false,
      exp: Math.floor(Date.now() / 1000 + 60 * 60),
    };
    const newSessionId = crypto.randomUUID();
    manageUserSessions(user.id, newSessionId, newSessionData);

    return new ApiResponse(200, true, "login successfull", newSessionId);
  }

  static async logout(sessionId: string, userId: string): Promise<ApiResponse> {
    if (sessionId) {
      deleteUserSession(userId, sessionId);
      console.log("user sessionsFUEL service logout", getUserSessions(userId));
      return new ApiResponse(200, true, "Logout successful", null);
    }
    return new ApiResponse(400, false, "Invalid session ID", null);
  }

  static async logoutAll(userId: string): Promise<ApiResponse> {
    deleteAllUserSessions(userId);
    console.log("user sessions service logout all", getUserSessions(userId));
    return new ApiResponse(200, true, "All sessions logged out successfully", null);
  }

  static async isAuthenticated(sessionId: string): Promise<ApiResponse> {
    const sessionData = getSession(sessionId);

    if (sessionData?.isGuestUser) {
      return new ApiResponse(200, true, "User is a guest", "guestUser");
    }

    return new ApiResponse(200, true, "User is authenticated", "authenticated");
  }
}
