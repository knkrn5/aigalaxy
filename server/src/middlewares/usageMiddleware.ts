import { usageModel } from "../models/usageModel.js";
import type { SubscriptionTypes } from "../models/userModel.js";
import type { Request, Response, NextFunction } from "express";

const planLimits: Partial<Record<SubscriptionTypes, { maxRequests: number; maxTokens: number }>> = {
  // guest: { maxRequests: 10, maxTokens: 1000 },
  free: { maxRequests: 10, maxTokens: 5000 },
  basic: { maxRequests: 100, maxTokens: 10000 },
};

export const checkUsage = async (plan: SubscriptionTypes) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userId = req.sessionData.userId;

    usageModel
      .findOne({ userId })
      .then((usage) => {
        if (!usage) {
          // return res.status(404).json("Usage data not found");
          return next();
        }

        const { aiRequestsCount, tokensUsed } = usage;

        const limits = planLimits[plan];

        if (!limits) {
          return res.status(400).json("Invalid plan");
        }

        if (aiRequestsCount >= limits.maxRequests) {
          return res.status(403).json("You have exceeded the maximum number of AI requests for your plan");
        }

        if (tokensUsed >= limits.maxTokens) {
          return res.status(403).json("You have exceeded the maximum number of tokens used for your plan");
        }

        next();
      })
      .catch((error) => {
        console.error("Error checking usage limits:", error);
        res.status(500).json("Internal server error");
      });
  };
};
