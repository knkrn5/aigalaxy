import mongoose, { Schema, Document } from "mongoose";

export interface IPlan extends Document {
  planName: string;
  planId: string;
  maxRequests: number;
  maxTokens: number;
}

const planSchema: Schema = new Schema(
  {
    planName: { type: String, required: true, unique: true, lowercase: true },
    planId: { type: String, required: true, unique: true },
  },
  {
    timestamps: true,
    strict: "throw",
  },
);

export const planModel = mongoose.model<IPlan>("Plan", planSchema);
