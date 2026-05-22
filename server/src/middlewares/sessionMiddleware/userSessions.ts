import { createSession, deleteSession, type SessionDatatype } from "./session.js";

export const userSessionsData = new Map<string, Set<string>>();

const MAX_SESSIONS_PER_USER = 2;

export const getUserSessions = (userId: string): Set<string> => {
  if (!userSessionsData.has(userId)) {
    userSessionsData.set(userId, new Set());
  }
  return userSessionsData.get(userId)!;
};

export const manageUserSessions = (userId: string, sessionId: string, sessionData: SessionDatatype) => {
  const userSessions = getUserSessions(userId);
  console.log("user sessions", userSessions);

  if (userSessions.size >= MAX_SESSIONS_PER_USER) {
    const oldestSessionId = userSessions.values().next().value;
    if (oldestSessionId) {
      userSessions.delete(oldestSessionId);
      deleteSession(oldestSessionId);
    }
  }

  /* const newSessionData: SessionDatatype = {
    userId: userId,
    isGuestUser: false,
    exp: Math.floor(Date.now() / 1000 + 60 * 60),
  };
  const newSessionId = crypto.randomUUID(); */

  createSession(sessionId, sessionData);
  userSessions.add(sessionId);
};

export const deleteUserSession = (userId: string, sessionId: string) => {
  const userSessions = getUserSessions(userId);
  if (userSessions.has(sessionId)) {
    userSessions.delete(sessionId);
    deleteSession(sessionId);
  }
};

export const deleteAllUserSessions = (userId: string) => {
  const userSessions = getUserSessions(userId);
  for (const sessionId of userSessions) {
    deleteSession(sessionId);
  }
  userSessions.clear();
};
