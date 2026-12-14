import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { SessionManager } from "../../managers/sessionManager.js";
import { CookieManager } from "../../managers/cookieManager.js";

const SessionIdSchema = z.uuid();

export const validateSessionMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const { sessionId } = req.signedCookies as { sessionId?: string };

  if (!sessionId) {
    res.setHeader("x-auth-type", "unauth");
    return res.status(401).json("Unauthorized: No session");
  }

  const parsedData = SessionIdSchema.safeParse(sessionId);
  if (!parsedData.success) {
    return res.status(400).json("Bad Request: Invalid sessionId format");
  }

  try {
    const sessionData = await SessionManager.getSession(sessionId);

    if (!sessionData) {
      res.setHeader("x-auth-type", "unauth");
      CookieManager.clearCookie(res, "sessionId");
      return res.status(401).json("Unauthorized: Session data not found");
    }

    /*   if (sessionData.exp <= Math.floor(Date.now() / 1000)) {
        await SessionManager.deleteSession(sessionId);
  
        res.setHeader("x-auth-type", "unauth");
        CookieManager.clearCookie(res, "sessionId");
        return res.status(401).json("Unauthorized: Session expired");
      } */

    if (sessionData.deviceFp !== req.deviceFp) {

      res.setHeader("x-auth-type", "unauth");
      // CookieManager.clearCookie(res, "sessionId");
      return res.status(403).json("Forbidden: Device fingerprint mismatch");
    }

    await SessionManager.refreshSession(sessionId, 12 * 60 * 60);
    req.sessionId = sessionId;
    req.sessionData = sessionData;
    res.setHeader("x-auth-type", sessionData.isGuest ? "guest" : "auth");

    next();
  } catch (err) {
    next(err);
  }
};
