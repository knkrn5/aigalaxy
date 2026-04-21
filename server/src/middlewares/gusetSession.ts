// import z from "zod";

// export interface SessionData {
//   userId: string;
//   exp: string;
// }

// const SessionIdSchema = z.uuid();

// export const gusetSessionsData = new Map<string, SessionData>();

// export const doesSessionExist = (sessionId: string): boolean => {
//   return gusetSessionsData.has(sessionId);
// };

// export const getSessionDataById = (sessionId: string) => {
//   return gusetSessionsData.get(sessionId);
// };

// export const deleteSessionById = (sessionId: string) => {
//   return gusetSessionsData.delete(sessionId);
// };

// const guestSessionMiddleware = (req, res, next) => {
//   const { sessionId } = req.signedCookies as { sessionId?: string };
//   const isProduction = process.env.NODE_ENV === "production";

//   if (!sessionId) {
//     return res.status(401).json("Unauthorized: No session");
//   }

//   const parsedData = SessionIdSchema.safeParse(sessionId);
//   if (!parsedData.success) {
//     return res.status(400).json("Bad Request: Invalid sessionId format");
//   }

//   // const doesSessionExist = doesSessionExist(sessionId);
//   // if (!doesSessionExist) {
//   //   return res.status(401).json("Unauthorized: Session not found");
//   // }

//   try {
//     const guestSessionData = getSessionDataById(sessionId);

//     if (!guestSessionData) {
//       deleteSessionById(sessionId);
//       res.clearCookie("sessionId", {
//         signed: true,
//         secure: isProduction,
//         httpOnly: true,
//         sameSite: isProduction ? "none" : "lax",
//       });
//       return res.status(401).json("Unauthorized: Session data not found");
//     }

//     if (Number.parseInt(guestSessionData.exp, 16) <= Math.floor(Date.now() / 1000)) {
//       deleteSessionById(sessionId);
//       res.clearCookie("sessionId", {
//         signed: true,
//         secure: isProduction,
//         httpOnly: true,
//         sameSite: isProduction ? "none" : "lax",
//       });
//       return res.status(401).json("Unauthorized: Session expired");
//     }

//     req.guestSessionData = guestSessionData;

//     next();
//   } catch (err) {
//     next(err);
//   }
// };
