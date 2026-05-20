import { googleOauthClient } from "../clients/googleOauthClient.js";
import { ApiResponse } from "../dtos/apiResponse.js";

export class OauthService {
  static async GoogleOAuth(idToken: string): Promise<ApiResponse> {
    const verifiedIdToken = await googleOauthClient.verifyIdToken({
      idToken,
      audience: process.env.client_id as string,
    });
    const userData = verifiedIdToken.getPayload();
    return new ApiResponse(200, true, "Google OAuth successful", userData);
  }
}