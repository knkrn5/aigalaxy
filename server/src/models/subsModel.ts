import mongoose from "mongoose";

const subsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    planId: { type: String, required: true },
    subscriptionId: { type: String, required: true, unique: true },
    status: { type: String, required: true },
    BillingCyclePeriodStart: { type: Date, default: null },
    BillingCyclePeriodEnd: { type: Date, default: null },
    subPeriodStart: { type: Date, default: null },
    subPeriodEnd: { type: Date, default: null },
  },
  {
    timestamps: true,
    strict: "throw",
  },
);

export const subsModel = mongoose.model("Subscription", subsSchema);
