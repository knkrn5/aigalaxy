import type { Request, Response, NextFunction } from "express";

export const sessions: any[] = [];

export const sessionMiddleware = (req: Request, res: Response, next: NextFunction) => {
  let { sessionId } = req.signedCookies;

  if (!sessionId) {
    // sessionId = Math.random().toString(16).slice(2);
    // res.cookie("sessionId", sessionId, { httpOnly: true, signed: true });
    return res.status(401).json("Unauthorized: No session");
  }

  try {
    console.log("sessionid: ", sessionId);
    console.log("sessions data", sessions);

    const sessionData = sessions.find((s) => s[sessionId])?.[sessionId];

    console.log("specific session data", sessionData);

    if (!sessionData) {
      //   return new ApiResponse(401, false, "Unauthorized session data not found", null);
      res.clearCookie("sessionId");
      return res.status(401).json("Unauthorized: Session data not found");
    }

    if (parseInt(sessionData.exp, 16) <= Math.floor(Date.now() / 1000)) {
      //   return new ApiResponse(401, false, "Session expired", null);
      res.clearCookie("sessionId");
      return res.status(401).json("Unauthorized: Session expired");
    }

    req.sessionData = sessionData;

    next();
  } catch (err) {
    next(err);
  }
};
