// import mongoose from "mongoose";

// const sessionSchema = new mongoose.Schema(
//   {
//     userId: {
//       type: mongoose.Schema.Types.ObjectId,
//       required: true,
//     },
//     debateId: {
//       type: mongoose.Schema.Types.UUID,
//       required: true,
//       ref: "DebateTitle",
//     },
//     debateTitle: {
//       type: String,
//       required: [true, "Debate title is required"],
//     },
//     debateMsgs: {
//       type: [mongoose.Schema.Types.Mixed],
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// export const sessionModel = mongoose.model("Session", sessionSchema);
