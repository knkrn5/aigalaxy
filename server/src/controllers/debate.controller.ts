import { DebateService } from "../services/debate.service.js";

export class DebateController {
  static async saveDebateTitle(req, res, next) {
    try {
      const { userId } = req.sessionData;
      const { debateId, debateTitle } = req.body;
      const result = await DebateService.saveDebateTitle(userId, debateId, debateTitle);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async saveDebateMsg(req, res, next) {
    try {
      const { userId } = req.sessionData;
      const { debateId, debateMsgs } = req.body;
      const result = await DebateService.saveDebateMsg(userId, debateId, debateMsgs);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
