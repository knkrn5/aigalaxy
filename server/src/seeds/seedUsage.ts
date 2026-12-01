import mongoose from "mongoose";
import "../clients/mongooseClient.js";
import { UsageManager } from "../managers/usageManager.js";
import { usageModel } from "../models/usageModel.js";
import type { SubscriptionTypes } from "../models/userModel.js";

// Change these values when seeding usage for a different user or plan.
const USER_ID = "6afbdd63e949212348e7f7eb";
const PLAN: SubscriptionTypes = "basic";

let session: mongoose.ClientSession | undefined;

try {
  session = await mongoose.startSession();

  await UsageManager.upsertUserUsage(USER_ID, PLAN, session);

  const usage = await usageModel.findOne({ userId: USER_ID }).lean();
  console.log("Usage seeded:", usage);
} catch (error) {
  console.error("Failed to seed usage:", error);
  process.exitCode = 1;
} finally {
  await session?.endSession();
  await mongoose.disconnect();
}
