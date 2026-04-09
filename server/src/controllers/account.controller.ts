import { AccountService } from "../services/account.service.js";

export class AccountController {
  static async getAccountDetails(req, res, next) {
    let { sessionId } = req.signedCookies;

    try {
      const result = await AccountService.getAccountDetails(sessionId);

      if (!result.success) {
        res.clearCookie("sessionId");
        return res.status(result.statusCode).json(result.message);
      }

      return res.status(200).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
