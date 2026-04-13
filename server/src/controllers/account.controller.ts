import { AccountService } from "../services/account.service.js";
import { deleteSessionById } from "../middlewares/session.js";

export class AccountController {
  static async getAccountDetails(req, res, next) {
    const { userId } = req.sessionData;
    const isProduction = process.env.NODE_ENV === "production";

    try {
      const result = await AccountService.getAccountDetails(userId);

      if (!result.success) {
        const { sessionId } = req.signedCookies as { sessionId?: string };

        if (sessionId) {
          deleteSessionById(sessionId);
        }

        res.clearCookie("sessionId", {
          signed: true,
          secure: isProduction,
          httpOnly: true,
          sameSite: isProduction ? "none" : "lax",
        });
        return res.status(result.statusCode).json(result.message);
      }

      return res.status(200).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
