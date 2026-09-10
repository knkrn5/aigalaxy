import type { Request, Response, NextFunction } from "express";
import { EmailService } from "../services/emailService.js";
import type { EmailData } from "../configs/emailTemplatesConfigs.js";

export class EmailController {
  private constructor() {}

  static async sendEmail(req: Request, res: Response, next: NextFunction) {
    try {
      const { toEmail, emailData } = req.body as {
        toEmail: string;
        emailData: EmailData;
      };

      const result = await EmailService.sendEmail(toEmail, emailData);

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      console.log("error msg", (err as Error).message);
      next(err);
    }
  }
}
