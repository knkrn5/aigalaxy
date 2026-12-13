import type { Request, Response, NextFunction } from "express";
import { RazorpayService } from "../services/razorpayService.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { PgValidator } from "../validators/pgValidator.js";
import type { SubscriptionWhTypes } from "../types/index.js";


export class RazorpayController {
  public static async createSub(req: Request, res: Response, next: NextFunction) {
    const { planName } = PgValidator.validateCreateSubRequest.parse(req.body);
    const userId = req.sessionData.userId;

    try {
      const result = await RazorpayService.createSub(userId, planName);
      console.log("exitng sub res ojb", result);

      res.status(result.statusCode).json(result.success ? result.data : result.message);
    } catch (err) {
      console.error("Error creating subscription:", err);
      next(err);
    }
  }


  public static async verifyPayment(req: Request, res: Response, next: NextFunction) {
    try {
      const reqBody = req.body as SubscriptionWhTypes;
      const signatureHeader = req.headers["x-razorpay-signature"];
      const signature = Array.isArray(signatureHeader) ? signatureHeader[0] : signatureHeader;
      const result = await RazorpayService.verifyPayment(reqBody, req.rawBody, signature);
      res.status(result.statusCode).json(result.success ? result.data : result.message);
    } catch (err) {
      next(err)
    }
  }
}
