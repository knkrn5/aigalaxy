import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { guestSessionModel } from "../../models/guestSessionModel.js";
import { SessionManager, type SessionDatatype } from "../../managers/sessionManager.js";
import { CSRFTokenManager } from "../../managers/csrfTokenManager.js";
import { usageModel } from "../../models/usageModel.js";
import { plansLimit } from "../../configs/plansConfigs.js";


export const initGuestvalidateSessionMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const { sessionId } = req.signedCookies as { sessionId?: string };
  const isProduction = process.env.NODE_ENV === "production";

  try {
    if (!sessionId) {
      const guestPlanLimit = plansLimit.guest;
      if (!guestPlanLimit) {
        throw new Error("Guest plan limits are not configured");
      }

      const createSessionData = await mongoose.connection.transaction(async (transactionSession) => {
        const [guestSession] = await guestSessionModel.create([{}], { session: transactionSession });
        if (!guestSession) {
          throw new Error("Guest Session Initialization did not return a document");
        }

        await usageModel.create(
          [
            {
              userId: guestSession.userId,
              maxRequests: guestPlanLimit.maxRequests,
              maxTokens: guestPlanLimit.maxTokens,
            },
          ],
          { session: transactionSession },
        );

        return guestSession;
      });

      const guestSessionData: SessionDatatype = {
        userId: createSessionData.userId.toString(),
        role: "guest",
        isGuest: true,
        exp: createSessionData.exp,
        deviceFp: req.deviceFp,
        plan: "free",
      };
      const newSessionId = crypto.randomUUID();
      await SessionManager.createSession(newSessionId, guestSessionData);

      res.cookie("sessionId", newSessionId, {
        signed: true,
        maxAge: 10 * 1000 * 60 * 60,
        secure: isProduction,
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
      });
      CSRFTokenManager.setCsrfCookie(req, res);

      req.signedCookies = req.signedCookies || {};
      req.signedCookies.sessionId = newSessionId;
    }

    next();
  } catch (err) {
    next(err);
  }
};
