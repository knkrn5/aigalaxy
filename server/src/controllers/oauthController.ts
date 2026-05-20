import type { Request, Response, NextFunction } from "express";
import { OauthService } from "../services/oauthService.js";

export class OauthController {
  static async GoogleOAuth(req: Request, res: Response, next: NextFunction) {
    try {
      const { idToken } = req.body;
      const result = await OauthService.GoogleOAuth(idToken);

      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
