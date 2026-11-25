import mongoose from "mongoose";

const usageSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    requestUsed: {
      type: Number,
      // required: true,
      default: 0,
    },
    tokensUsed: {
      type: Number,
      // required: true,
      default: 0,
    },
    maxRequests: {
      type: Number,
      required: true,
      default: 0,
    },
    maxTokens: {
      type: Number,
      required: true,
      default: 0,
    },
    period: { type: String },
  },
  {
    timestamps: true,
  },
);

export const usageModel = mongoose.model("Usage", usageSchema);
