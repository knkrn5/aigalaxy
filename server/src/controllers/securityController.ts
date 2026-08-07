import type { Request, Response, NextFunction } from "express";
import { SecurityService } from "../services/securityService.js";

export class SecurityController {
  private constructor() {}

  static async reportCsp(req: Request, res: Response, next: NextFunction) {
    try {
      await SecurityService.logCspReport(req.body);
      return res.status(200).send("OK");
    } catch (err) {
      next(err);
    }
  }

  static issueCsrf(req: Request, res: Response, next: NextFunction) {
    try {
      const existing = req.cookies?.[SecurityService.CSRF_COOKIE] as string | undefined;
      const token = existing || SecurityService.setCsrfCookie(res);
      if (!existing) {
        return res.status(200).json({ csrfToken: token });
      }
      return res.status(200).json({ csrfToken: existing });
    } catch (err) {
      next(err);
    }
  }
}
