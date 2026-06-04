import { SessionManager, type SessionDatatype } from "./sessionManager.js";

// import {  type SessionDatatype } from "../middlewares/sessionMiddleware/validateSession.js";

export const userSessionsData = new Map<string, Set<string>>();

const MAX_SESSIONS_PER_USER = 2;

export const getUserSessions = (userId: string): Set<string> => {
  if (!userSessionsData.has(userId)) {
    userSessionsData.set(userId, new Set());
  }
  return userSessionsData.get(userId)!;
};

export const manageUserSessions = async (userId: string, userRole: string) => {
  const userSessions = getUserSessions(userId);
  console.log("user sessions", userSessions);

  if (userSessions.size >= MAX_SESSIONS_PER_USER) {
    const oldestSessionId = userSessions.values().next().value;
    if (oldestSessionId) {
      userSessions.delete(oldestSessionId);
      await SessionManager.deleteSession(oldestSessionId);
    }
  }

  const newSessionData: SessionDatatype = {
    userId: userId,
    role: userRole,
    isGuest: false,
    exp: Math.floor(Date.now() / 1000 + 60 * 60),
  };
  const newSessionId: string = crypto.randomUUID();

  await SessionManager.createSession(newSessionId, newSessionData);
  userSessions.add(newSessionId);
  return newSessionId;
};

export const deleteUserSession = async (userId: string, sessionId: string) => {
  const userSessions = getUserSessions(userId);
  if (userSessions.has(sessionId)) {
    userSessions.delete(sessionId);
    const isSessionDeleted = await SessionManager.deleteSession(sessionId);
  }
};

export const deleteSpecificUserAllSessions = async (userId: string) => {
  const userSessions = getUserSessions(userId);
  for (const sessionId of userSessions) {
    await SessionManager.deleteSession(sessionId);
  }
};
