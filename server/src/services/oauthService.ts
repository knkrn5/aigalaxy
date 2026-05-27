import { googleOauthClient } from "../clients/googleOauthClient.js";
import { EnvConfig } from "../configs/envConfig.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { userModel } from "../models/userModel.js";
import { AuthService } from "./authService.js";

export class OauthService {
  static async GoogleOAuth(idToken: string, oldSessionId: string): Promise<ApiResponse> {
    const verifiedAndDecodedToken = await googleOauthClient.verifyIdToken({
      idToken,
      audience: EnvConfig.envs.GOOGLE_OAUTH_CLIENT_ID,
    });

    const userData = verifiedAndDecodedToken.getPayload();

    if (!userData || !userData.email) {
      return new ApiResponse(400, false, "Invalid Google ID token", null);
    }

    if (userData.email_verified === false) {
      return new ApiResponse(400, false, "Google email not verified", null);
    }

    const user = await userModel.findOne({ email: userData.email });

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

      if (user.avatar) {
        if (user.avatar.includes("googleusercontent.com")) {
          if (userData.picture && user.avatar !== userData.picture) {
            user.avatar = userData.picture;
            await user.save();
          }
        }
      } else {
        if (userData.picture) {
          user.avatar = userData.picture;
          await user.save();
        }
      }

      const loginResult = await AuthService.login(userData.email, user.password, true, oldSessionId);
      return loginResult;
    }

    // return new ApiResponse(200, true, "Google OAuth successful", newSessionId);
  }
}
