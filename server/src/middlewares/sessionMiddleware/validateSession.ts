import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { SessionManager } from "../../managers/sessionManager.js";


const SessionIdSchema = z.uuid();

/* export interface SessionDatatype {
  userId: string;
  role: string;
  isGuest: boolean;
  exp: number;
}

//===================sep==================

export const sessionsData = new Map<string, SessionDatatype>();

export const doesSessionExist = (sessionId: string): boolean => {
  return sessionsData.has(sessionId);
};

export const createSession = (sessionId: string, sessionData: SessionDatatype) => {
  sessionsData.set(sessionId, sessionData);
};

export const getSession = (sessionId: string) => {
  return sessionsData.get(sessionId);
};

export const getAllSessions = () => {
  const mapArr = Array.from(sessionsData);
  const objArr = mapArr.map(([sessionId, sessionData]) => ({ sessionId, userId: sessionData.userId }));
  return objArr;
};

export const deleteSession = (sessionId: string) => {
  return sessionsData.delete(sessionId);
};

//===================sep================== */

export const sessionMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const { sessionId } = req.signedCookies as { sessionId?: string };
  const isProduction = process.env.NODE_ENV === "production";

  if (!sessionId) {
    res.setHeader("x-auth-type", "unauth");
    return res.status(401).json("Unauthorized: No session");
  }

  const parsedData = SessionIdSchema.safeParse(sessionId);
  if (!parsedData.success) {
    return res.status(400).json("Bad Request: Invalid sessionId format");
  }

  // const doesSessionExist = doesSessionExist(sessionId);
  // if (!doesSessionExist) {
  //   return res.status(401).json("Unauthorized: Session not found");
  // }

  try {
    const sessionData = await SessionManager.getSession(sessionId);

    if (!sessionData) {
      res.setHeader("x-auth-type", "unauth");
      res.clearCookie("sessionId", {
        signed: true,
        secure: isProduction,
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
      });
      return res.status(401).json("Unauthorized: Session data not found");
    }

    if (sessionData.exp <= Math.floor(Date.now() / 1000)) {
      await SessionManager.deleteSession(sessionId);

      res.setHeader("x-auth-type", "not-auth");
      res.clearCookie("sessionId", {
        signed: true,
        secure: isProduction,
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
      });
      return res.status(401).json("Unauthorized: Session expired");
    }

    console.log("session data from middleware", sessionData);

    req.sessionId = sessionId;
    req.sessionData = sessionData;
    res.setHeader("x-auth-type", sessionData.isGuest ? "guest" : "auth");

    next();
  } catch (err) {
    next(err);
  }
};
