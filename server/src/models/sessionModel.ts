import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      default: () => new mongoose.Types.ObjectId(),
      required: true,
    },
    exp: {
      type: String,
      default: () => Math.floor(Date.now() / 1000 + 60 * 60).toString(16),
    },
  },
  {
    timestamps: true,
  },
);

export const sessionModel = mongoose.model("Session", sessionSchema);
