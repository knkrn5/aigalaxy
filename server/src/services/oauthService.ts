import { googleOauthClient } from "../clients/googleOauthClient.js";
import { EnvConfig } from "../configs/envConfig.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import type { SessionDatatype } from "../middlewares/sessionMiddleware/session.js";
import { manageUserSessions } from "../middlewares/sessionMiddleware/userSessions.js";
import { userModel } from "../models/userModel.js";

export class OauthService {
  static async GoogleOAuth(idToken: string): Promise<ApiResponse> {
    const verifiedAndDecodedToken = await googleOauthClient.verifyIdToken({
      idToken,
      audience: EnvConfig.envs.GOOGLE_OAUTH_CLIENT_ID,
    });
    console.log("google back res", verifiedAndDecodedToken);
    const userData = verifiedAndDecodedToken.getPayload();

    if (!userData || !userData.email) {
      return new ApiResponse(400, false, "Invalid Google ID token", null);
    }

    let user = await userModel.findOne({ email: userData.email });

    if (!user) {
      user = await userModel.create({
        avatar: userData.picture || "",
        firstName: userData.given_name || "Google User",
        lastName: userData.family_name || "",
        email: userData.email,
        oauth: {
          googleId: userData.sub || null,
        },
        password: crypto.randomUUID(),
      });

      // return new ApiResponse(200, true, "Google OAuth successful", newUser);
    } else if (user.oauth?.googleId !== userData.sub) {
      if (!user.oauth) {
        user.oauth = { googleId: null, githubId: null };
      }
      user.oauth.googleId = userData.sub || null;
      await user.save();
    }

    const newSessionData: SessionDatatype = {
      userId: user.id,
      isGuestUser: false,
      exp: Math.floor(Date.now() / 1000 + 60 * 60),
    };

    const newSessionId = crypto.randomUUID();
    manageUserSessions(user.id, newSessionId, newSessionData);

    return new ApiResponse(200, true, "Google OAuth successful", newSessionId);
  }
}
