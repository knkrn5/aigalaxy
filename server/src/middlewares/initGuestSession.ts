import type { Request, Response, NextFunction } from "express";
import { sessionsData } from "./sessionMiddleware/validateSession.js";
import { type SessionDatatype } from "./sessionMiddleware/validateSession.js";
import { sessionModel } from "../models/sessionModel.js";

export const initGuestSessionMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const { sessionId } = req.signedCookies as { sessionId?: string };
  const isProduction = process.env.NODE_ENV === "production";

  try {
    if (!sessionId) {
      const createSessionData = await sessionModel.create({});
      const guestSessionData: SessionDatatype = {
        userId: createSessionData.userId.toString(),
        userRole: "guest",
        isGuestUser: true,
        exp: createSessionData.exp,
      };
      const newSessionId = crypto.randomUUID();
      // await sessionModel.create({
      //   userId: guestSessionData.userId,
      // });

      sessionsData.set(newSessionId, guestSessionData);

      res.cookie("sessionId", newSessionId, {
        signed: true,
        maxAge: 10 * 1000 * 60 * 60,
        secure: isProduction,
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
      });

      req.signedCookies = req.signedCookies || {};
      req.signedCookies.sessionId = newSessionId;
    }

    next();
  } catch (err) {
    next(err);
  }
};