import type { Request, Response, NextFunction } from "express";
import { DebateService } from "../services/debateService.js";
import { DebateValidator } from "../validators/debateValidator.js";



export class DebateController {
  /* static async saveDebateTitle(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;
      const { debateId, userGivenTopic, debateTitle } = DebateValidator.debateTitleSchema.parse(req.body);
      const result = await DebateService.saveDebateTitle(userId, debateId, userGivenTopic, debateTitle);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  } */

  static async saveDebateMsg(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;
      const { debateId, debateMsg } = req.body;
      const result = await DebateService.saveDebateMsg(userId, debateId, debateMsg);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async getDebateTitles(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;
      const result = await DebateService.getDebateTitles(userId);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async getDebateTitle(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;
      const { debateId } = req.params as { debateId: string };
      const result = await DebateService.getDebateTitle(userId, debateId);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async getDebateMsgs(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;
      const { debateId } = req.params as { debateId: string };
      const result = await DebateService.getDebateMsgs(userId, debateId);
      res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }

  static async deleteDebate(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;
      const { debateId } = req.params as { debateId: string };
      const result = await DebateService.deleteDebate(userId, debateId);
      res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }
}
