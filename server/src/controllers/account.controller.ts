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

  static async update(req: Request, res: Response, next: NextFunction) {
    try {
      const userdata = req.body;
      const result = await AccountService.update(userdata);
      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }
}
