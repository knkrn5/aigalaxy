import type { Request, Response, NextFunction } from "express";
import { AdminService } from "../services/adminService.js";

export class AdminController {
  private constructor() {}

  static async getAllLoginedInUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await AdminService.getAllLoginedInUsers();
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async removeUserSession(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.body;
      const currentUserRole = req.sessionData.role;
      const result = await AdminService.removeUserSession(currentUserRole, userId);
      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.params as { userId: string };
      console.log("req params", userId);
      const result = await AdminService.deleteUser(userId);
      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }
}
