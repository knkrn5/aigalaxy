import mongoose from "mongoose";
import { ApiResponse } from "../dtos/apiResponse.js";
import { debateModel, debateTitleModel } from "../models/debateModel.js";

export class DebateService {
  static async saveDebateTitle(userId: string, debateId: string, userGivenTopic: string, debateTitle: string) {
    const debateTitleDocument = new debateTitleModel({
      userId: userId,
      debateId: debateId,
      userGivenTopic: userGivenTopic,
      debateTitle: debateTitle,
    });

    const savedDebateTitle = await debateTitleDocument.save();
    // console.log("Saved Debate Title:", savedDebateTitle);

    return new ApiResponse(200, true, "Debate title saved successfully", savedDebateTitle);
  }

  static async saveDebateMsg(userId: string, debateId: string, debateMsg: object) {
    const savedDebateMsg = await debateModel.findOneAndUpdate(
      { userId, debateId },
      {
        // $setOnInsert: { userId, debateId },
        $push: { debateMsgs: debateMsg },
      },
      {
        returnDocument: "after",
        upsert: true,
      },
    );

    // console.log("Saved Debate Msg:", savedDebateMsg);
    return new ApiResponse(200, true, "Debate msg saved successfully", savedDebateMsg);
  }

  static async getDebateTitles(userId: string) {
    const debateTitles = await debateTitleModel
      .find({ userId }, { debateId: 1, debateTitle: 1, _id: 0 })
      .sort({ updatedAt: -1 });

    return new ApiResponse(200, true, "Debate titles retrieved successfully", debateTitles);
  }

  static async getDebateTitle(userId: string, debateId: string) {
    const debateTitle = await debateTitleModel.findOne({ userId, debateId }, { debateTitle: 1, _id: 0 });

    if (!debateTitle) {
      return new ApiResponse(404, false, "Debate title not found", null);
    }

    return new ApiResponse(200, true, "Debate title retrieved successfully", debateTitle.debateTitle);
  }

  static async getDebateMsgs(userId: string, debateId: string) {
    const debate = await debateModel.findOne({ userId, debateId }, { debateMsgs: 1, _id: 0 });

    if (!debate) {
      return new ApiResponse(404, false, "Debate not found", null);
    }

    return new ApiResponse(200, true, "Debate msgs retrieved successfully", debate.debateMsgs);
  }

  static async deleteDebate(userId: string, debateId: string) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const deletedTitle = await debateTitleModel.findOneAndDelete({ userId, debateId }, { session });
      if (!deletedTitle) {
        await session.abortTransaction();
        return new ApiResponse(404, false, "Debate not found", null);
      }

      await debateModel.findOneAndDelete({ userId, debateId }, { session });

      await session.commitTransaction();
      return new ApiResponse(200, true, "Debate deleted successfully", null);
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }
}
