import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

const SessionIdSchema = z.uuid();

export interface SessionData {
  userId: string;
  exp: string;
}

type SessionRecord = Record<string, SessionData>;

export const sessions: SessionRecord[] = [];

export const deleteSessionById = (sessionId: string): void => {
  const sessionIndex = sessions.findIndex((session) => session[sessionId]);

  if (sessionIndex >= 0) {
    sessions.splice(sessionIndex, 1);
  }
};

export const sessionMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const { sessionId } = req.signedCookies as { sessionId?: string };
  const isProduction = process.env.NODE_ENV === "production";

  if (!sessionId) {
    return res.status(401).json("Unauthorized: No session");
  }

  const parsedData = SessionIdSchema.safeParse(sessionId);
  if (!parsedData.success) {
    return res.status(400).json("Bad Request: Invalid sessionId format");
  }

  try {
    const sessionData = sessions.find((s) => s[sessionId])?.[sessionId];

    if (!sessionData) {
      deleteSessionById(sessionId);
      res.clearCookie("sessionId", {
        signed: true,
        secure: isProduction,
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
      });
      return res.status(401).json("Unauthorized: Session data not found");
    }

    if (Number.parseInt(sessionData.exp, 16) <= Math.floor(Date.now() / 1000)) {
      deleteSessionById(sessionId);
      res.clearCookie("sessionId", {
        signed: true,
        secure: isProduction,
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
      });
      return res.status(401).json("Unauthorized: Session expired");
    }

    req.sessionData = sessionData;

    next();
  } catch (err) {
    next(err);
  }
};
