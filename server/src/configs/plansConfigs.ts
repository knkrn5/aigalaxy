import type { SubscriptionTypes } from "../models/userModel.js";

export const planLimits: Partial<Record<SubscriptionTypes, { maxRequests: number; maxTokens: number }>> = {
  // guest: { maxRequests: 10, maxTokens: 1000 },
  guest: { maxRequests: 5, maxTokens: 2000 },
  free: { maxRequests: 10, maxTokens: 5000 },
  basic: { maxRequests: 100, maxTokens: 10000 },
};
