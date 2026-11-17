import type { Request, Response, NextFunction } from "express";
// import { sessionsData } from "./validateSession.js";
// import { type SessionDatatype } from "./validateSession.js";
import { guestSessionModel } from "../../models/guestSessionModel.js";
import { SessionManager, type SessionDatatype } from "../../managers/sessionManager.js";
import { CSRFTokenManager } from "../../managers/csrfTokenManager.js";


export const initGuestvalidateSessionMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const { sessionId } = req.signedCookies as { sessionId?: string };
  const isProduction = process.env.NODE_ENV === "production";

  try {
    if (!sessionId) {
      const createSessionData = await guestSessionModel.create({});
      const guestSessionData: SessionDatatype = {
        userId: createSessionData.userId.toString(),
        role: "guest",
        isGuest: true,
        exp: createSessionData.exp,
        deviceFp: req.deviceFp,
        plan: "free",
      };
      const newSessionId = crypto.randomUUID();
      // await guestSessionModel.create({
      //   userId: guestSessionData.userId,
      // });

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
