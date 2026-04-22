import mongoose, { Types } from "mongoose";
import { sessionsData } from "./session.js";
import {type SessionDatatype} from "./session.js";

export const initGuestSessionMiddleware = (req, res, next) => {
  const { sessionId } = req.signedCookies as { sessionId?: string };
  const isProduction = process.env.NODE_ENV === "production";

  //   const parsedData = SessionIdSchema.safeParse(sessionId);
  //   if (!parsedData.success) {
  //     return res.status(400).json("Bad Request: Invalid sessionId format");
  //   }

  // const doesSessionExist = doesSessionExist(sessionId);
  // if (!doesSessionExist) {
  //   return res.status(401).json("Unauthorized: Session not found");
  // }

  try {
    if (!sessionId) {
      const guestSessionData: SessionDatatype = {
        userId: new Types.ObjectId().toString(),
        isGuestUser: true,
        exp: Math.floor(Date.now() / 1000 + 60 * 60).toString(16),
      };
      const newSessionId = crypto.randomUUID();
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

// function isGuestUser(res, req, next) {
//   const { sessionId } = req.signedCookies as { sessionId?: string };
//   const isProduction = process.env.NODE_ENV === "production";
// }
