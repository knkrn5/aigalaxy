const sessionsData = new Map<string, object>();

sessionsData.set("id1", {
  userId: "64a1f0c2e4b0f8a1b2c3d4e5",
  createdAt: new Date(),
});

export const doesSessionExist = (sessionId: string): boolean => {
  return sessionsData.has(sessionId);
};

export const getSessionDataById = (sessionId: string) => {
  return sessionsData.get(sessionId);
};

export const deleteSessionById = (sessionId: string) => {
  return sessionsData.delete(sessionId);
};

// export const sessionMiddleware = (req, res, next) => {
//   const { sessionId } = req.signedCookies as { sessionId?: string };

//   if (!sessionId) {
//     return res.status(401).json("Unauthorized: No session");
//   }

//   const sessionData = getSessionDataById(sessionId);

//   if (!sessionData) {
//     return res.status(401).json("Unauthorized: Session data not found");
//   }

//   req.sessionData = sessionData;

//   next();
// }

console.log(doesSessionExist("id1"));
console.log(getSessionDataById("id1"));
console.log(deleteSessionById("id1"));
