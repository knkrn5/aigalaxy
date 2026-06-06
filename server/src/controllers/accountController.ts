import type { Request, Response, NextFunction } from "express";
import { AccountService } from "../services/accountService.js";

export class AccountController {
  static async getUserProfile(req: Request, res: Response, next: NextFunction) {
    const { userId } = req.sessionData;

    try {
      const result = await AccountService.getUserProfile(userId);

     /*  if (!result.success) {
        res.setHeader("x-auth-type", "unauth");
        res.clearCookie("sessionId", {
          signed: true,
          secure: false,
          httpOnly: true,
          sameSite: "lax",
        });
      } */
      return res.status(result.statusCode).json(result.data);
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

  static async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;
      const result = await AccountService.hardDeleteUser(userId);
      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }
}
