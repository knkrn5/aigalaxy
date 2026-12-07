import mongoose from "mongoose";
import "../src/clients/mongooseClient.js";
import { planModel } from "../src/models/plansModel.js";

const plans = [
  {
    planName: "Free",
    planId: "free",
    // price: 0,
  },
  {
    planName: "Basic_monthly",
    planId: "plan_TxemQXCJF6Nnqu",
    // price: 199
  },
  {
    planName: "Basic_yearly",
    planId: "plan_TxenotXVbCf9YL",
    // price: 1999
  },
  {
    planName: "Plus_monthly",
    planId: "plan_TxepgLs3kpx3R2",
    // price: 499
  },
  {
    planName: "Plus_yearly",
    planId: "plan_TxeomZQJil6TDl",
    // price: 4999
  },
];

try {
  const result = await planModel.bulkWrite(
    plans.map((plan) => ({
      updateOne: {
        filter: { planId: plan.planId },
        update: { $set: plan },
        upsert: true,
      },
    })),
  );

  console.log(
    `Plans seeded: ${result.upsertedCount} created, ${result.modifiedCount} updated.`,
  );
} catch (error) {
  console.error("Failed to seed plans:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
