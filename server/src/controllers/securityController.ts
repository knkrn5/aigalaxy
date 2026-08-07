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
}
