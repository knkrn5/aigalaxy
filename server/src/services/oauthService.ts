import { googleOauthClient } from "../clients/googleOauthClient.js";
import { EnvConfig } from "../configs/envConfig.js";
import { ApiResponse } from "../dtos/apiResponse.js";


export class OauthService {
  static async GoogleOAuth(idToken: string): Promise<ApiResponse> {
    const verifiedIdToken = await googleOauthClient.verifyIdToken({
      idToken,
      audience: EnvConfig.envs.GOOGLE_OAUTH_CLIENT_ID,
    });
    console.log("google back res", verifiedIdToken)
    const userData = verifiedIdToken.getPayload();
    return new ApiResponse(200, true, "Google OAuth successful", userData);
  }
}