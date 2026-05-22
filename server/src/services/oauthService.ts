import { googleOauthClient } from "../clients/googleOauthClient.js";
import { EnvConfig } from "../configs/envConfig.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import type { SessionDatatype } from "../middlewares/sessionMiddleware/session.js";
import { manageUserSessions } from "../middlewares/sessionMiddleware/userSessions.js";
import { userModel } from "../models/userModel.js";
import { AuthService } from "./authService.js";

export class OauthService {
  static async GoogleOAuth(idToken: string, oldSessionId: string): Promise<ApiResponse> {
    const verifiedAndDecodedToken = await googleOauthClient.verifyIdToken({
      idToken,
      audience: EnvConfig.envs.GOOGLE_OAUTH_CLIENT_ID,
    });
    // console.log("google back res", verifiedAndDecodedToken);
    const userData = verifiedAndDecodedToken.getPayload();

    if (!userData || !userData.email) {
      return new ApiResponse(400, false, "Invalid Google ID token", null);
    }

    let user = await userModel.findOne({ email: userData.email });
    // let user = await userModel.exists({ email: userData.email });

    if (!user) {
      const userInfo = {
        avatar: userData.picture || "",
        firstName: userData.given_name || "Google User",
        lastName: userData.family_name || "",
        email: userData.email,
        oauth: {
          googleId: userData.sub || null,
        },
        password: crypto.randomUUID(),
      };

      console.log("userInfo", userInfo);

      const registerResult = await AuthService.register(userInfo, true, oldSessionId);
      return registerResult;
    } else {
      if (user.oauth?.googleId !== userData.sub) {
        if (!user.oauth) {
          user.oauth = { googleId: null };
        }
        user.oauth.googleId = userData.sub || null;
        await user.save();
      }

      const loginResult = await AuthService.login(userData.email, user.password, true, oldSessionId);
      return loginResult;
    }

    // const newSessionData: SessionDatatype = {
    //   userId: user.id,
    //   isGuestUser: false,
    //   exp: Math.floor(Date.now() / 1000 + 60 * 60),
    // };

    // const newSessionId = crypto.randomUUID();
    // manageUserSessions(user.id, newSessionId, newSessionData);

    // return new ApiResponse(200, true, "Google OAuth successful", newSessionId);
  }
}
