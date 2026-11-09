import type { Request, Response, NextFunction } from "express";
import { RazorpayService } from "../services/razorpayService.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { PgValidator } from "../validators/pgValidator.js";


export class RazorpayController {
  public static async createSub(req: Request, res: Response, next: NextFunction) {
    const { planName } =  PgValidator.validateCreateSubRequest(req.body);
    const userId = req.sessionData.userId;

    try {
      const result = await RazorpayService.createSub(userId, planName);
      res.status(result.statusCode).json(result);
    } catch (err) {
      console.error("Error creating subscription:", err);
      next(err);
    }
  }
}
