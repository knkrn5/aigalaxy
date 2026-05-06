import type { Request, Response, NextFunction } from "express";
import { AccountService } from "../services/account.service.js";

export class AccountController {
  static async getAccountDetails(req: Request, res: Response, next: NextFunction) {
    const { userId } = req.sessionData;

    try {
      const result = await AccountService.getAccountDetails(userId);
      return res.status(200).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
