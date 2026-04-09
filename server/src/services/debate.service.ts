import { ApiResponse } from "../dtos/apiResponse.js";
import { debateModel, debateTitleModel } from "../models/debate.model.js";

export class DebateService {
  static async saveDebateTitle(userId: string, debateId: string, debateTitle: string) {
    const debateTitleDocument = new debateTitleModel({
      userId: userId,
      debateId: debateId,
      debateTitle: debateTitle,
    });

    const savedDebateTitle = await debateTitleDocument.save();
    console.log("Saved Debate Title:", savedDebateTitle);

    return new ApiResponse(200, true, "Debate title saved successfully", savedDebateTitle);
  }

  static async saveDebateMsg(userId: string, debateId: string, debateMsgs: any[]) {
    const debateMsgDocument = new debateModel({
      userId: userId,
      debateId: debateId,
      debateMsgs: debateMsgs,
    });

    const savedDebateMsg = await debateMsgDocument.save();
    console.log("Saved Debate Msg:", savedDebateMsg);
    return new ApiResponse(200, true, "Debate msg saved successfully", savedDebateMsg);
  }
}
