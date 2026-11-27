import { usageModel } from "../models/usageModel.js";
import type { Request, Response, NextFunction } from "express";


export const checkUsage = async () => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.sessionData.userId;

      const usage = await usageModel.findOne({ userId });
      if (!usage) {
        return res.status(401).json("usage data not found");
        // return next();
      }

      const { requestUsed, tokensUsed, maxRequests, maxTokens } = usage;

      if (requestUsed >= maxRequests) {
        return res.status(403).json("You have exceeded the maximum number of AI requests for your plan");
      }

      if (tokensUsed >= maxTokens) {
        return res.status(403).json("You have exceeded the maximum number of tokens used for your plan");
      }

      next();
    } catch (err) {
      console.error("Error checking usage limits:", err);
      res.status(500).json("Internal server error");
    };
  };
};
