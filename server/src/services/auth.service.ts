import { ApiResponse } from "../dtos/apiResponse.js";
import { type SessionDatatype, sessionsData } from "../middlewares/session.js";
import { userModel } from "../models/user.model.js";
import { getSessionDataById, deleteSessionById } from "../middlewares/session.js";
import { debateModel, debateTitleModel } from "../models/debate.model.js";
import { Types } from "mongoose";

export class AuthService {
  private constructor() {}

  static async register(userdata, oldSessionId: string) {
    // if (oldSessionId) {
    const sessionData = getSessionDataById(oldSessionId);
    //   console.log("sessionData from login service", sessionData);

    //   if (sessionData?.userId) {
    //     await debateTitleModel.updateMany({ userId: sessionData.userId }, { userId: user.id });
    //     await debateModel.updateMany({ userId: sessionData.userId }, { userId: user.id });
    //   }

    //   deleteSessionById(oldSessionId);
    //   // return new ApiResponse(401, false, "Already logged in", oldSessionId);
    // }

    // const data = await userModel.create({
    //   _id: sessionData?.userId ?  sessionData.userId : new Types.ObjectId(),
    //   firstName: userdata.firstName,
    //   email: userdata.email,
    //   password: userdata.password,
    // });

    console.log("session data from service register", sessionData);

    const data = await userModel.create({
      ...userdata,
      _id: sessionData?.userId ? sessionData.userId : new Types.ObjectId(),
    });

    return new ApiResponse(200, true, "User registered successfully", data);
  }

  static async login(email, password, oldSessionId): Promise<ApiResponse> {
    const user = await userModel.findOne({ email });

    if (!user) {
      return new ApiResponse(401, false, "Invalid email or password", null);
    }

    // const match = await bcrypt.compare(password, user.password);
    const match = await user.comparePassword(password);
    if (!match) {
      return new ApiResponse(401, false, "Invalid  password", null);
    }

    if (oldSessionId) {
      const sessionData = getSessionDataById(oldSessionId);
      console.log("sessionData from login service", sessionData);

      if (sessionData?.userId) {
        await debateTitleModel.updateMany({ userId: sessionData.userId }, { userId: user.id });
        await debateModel.updateMany({ userId: sessionData.userId }, { userId: user.id });
      }

      deleteSessionById(oldSessionId);
      // return new ApiResponse(401, false, "Already logged in", oldSessionId);
    }

    // return new ApiResponse(401, false, "loggin not allowed test", oldSessionId);

    const cookiedata: SessionDatatype = {
      userId: user.id,
      isGuestUser: false,
      exp: Math.floor(Date.now() / 1000 + 60 * 60).toString(16),
    };

    // const cookiebase64url = Buffer.from(JSON.stringify(cookiedata)).toString('base64url')
    // ;

    const sessionId = crypto.randomUUID();
    sessionsData.set(sessionId, cookiedata);

    return new ApiResponse(200, true, "login successfull", sessionId);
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

  static async logout(sessionId: string): Promise<ApiResponse> {
    if (sessionId) {
      deleteSessionById(sessionId);
      return new ApiResponse(200, true, "Logout successful", null);
    }
    return new ApiResponse(400, false, "Invalid session ID", null);
  }

  static async isAuthenticated(sessionId: string): Promise<ApiResponse> {
    const sessionData = getSessionDataById(sessionId);

    // const userId = sessionData?.userId;

    // if (!userId) {
    //   return new ApiResponse(400, false, "User Id is missing", "notAuthenticated");
    // }

    if (sessionData?.isGuestUser) {
      return new ApiResponse(200, true, "User is a guest", "guestUser");
    }

    // const doesUserExist = await userModel.exists({ _id: userId });
    // if (!doesUserExist) {
    //   return new ApiResponse(200, true, "User is a guest", "guestUser");
    // }

    return new ApiResponse(200, true, "User is authenticated", "authenticated");
  }
}
