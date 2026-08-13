import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId(),
      required: true,
    },
    exp: {
      type: Number,
      default: () => Math.floor(Date.now() / 1000 + 24 * 60 * 60),
    },
  },
  {
    timestamps: true,
  },
);

sessionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 24 * 60 * 60 });

export const sessionModel = mongoose.model("Session", sessionSchema);
