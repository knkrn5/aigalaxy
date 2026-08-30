import mongoose from "mongoose";

const debateTitleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    debateId: {
      type: mongoose.Schema.Types.UUID,
      required: true,
      unique: true,
    },
    userGivenTopic: {
      type: String,
      required: [true, "User topic input is required"],
    },
    debateTitle: {
      type: String,
      required: [true, "Debate title is required"],
    },
  },
  {
    timestamps: true,
  },
);

export const debateTitleModel = mongoose.model("DebateTitle", debateTitleSchema);

const debateSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  debateId: {
    type: mongoose.Schema.Types.UUID,
    required: true,
    ref: "DebateTitle",
  },
  debateMsgs: {
    type: [mongoose.Schema.Types.Mixed],
  },
}, {
  timestamps: true,
});

export const debateModel = mongoose.model("Debate", debateSchema);
