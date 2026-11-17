import { UsageService } from "../services/usageService.js";
import type { Request, Response, NextFunction } from "express";
import { UserIdValidator } from "../validators/userIdvalidator.js";

export class UsageController {
  private constructor() { }

  public static async getUsage(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = UserIdValidator.userIdSchema.parse(req.sessionData);
      const result = await UsageService.getUsage(userId);
      return res.status(result.statusCode).send(result.success ? result.data : result.message)
    } catch (err) {
      next(err)
    }
  }
}
