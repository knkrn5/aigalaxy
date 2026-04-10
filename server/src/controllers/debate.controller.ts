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
      const { debateId, debateMsg } = req.body;
      const result = await DebateService.saveDebateMsg(userId, debateId, debateMsg);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async getDebateTitles(req, res, next) {
    try {
      const { userId } = req.sessionData;
      const result = await DebateService.getDebateTitles(userId);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async getDebateMsgs(req, res, next) {
    try {
      const { userId } = req.sessionData;
      const { debateId } = req.params;
      const result = await DebateService.getDebateMsgs(userId, debateId);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
