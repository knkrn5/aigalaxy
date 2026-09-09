import type { Request, Response, NextFunction } from "express";
import { OauthService } from "../services/oauthService.js";
import { CSRFTokenManager } from "../managers/csrfTokenManager.js";

export class OauthController {
  private static readonly isProduction = process.env.NODE_ENV === "production";

  static async GoogleOAuth(req: Request, res: Response, next: NextFunction) {
    const { sessionId } = req.signedCookies as { sessionId: string };
    try {
      const { idToken } = req.body;
      const deviceFp = req.deviceFp;
      const result = await OauthService.GoogleOAuth(idToken, sessionId, deviceFp);

      if (result.success) {
        res.setHeader("x-auth-type", "auth");
        res.cookie("sessionId", result.data, {
          signed: true,
          maxAge: 10 * 1000 * 60 * 60,
          secure: OauthController.isProduction,
          httpOnly: true,
          sameSite: OauthController.isProduction ? "none" : "lax",
        });
        CSRFTokenManager.setCsrfCookie(req, res);
      }

      res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }
}
