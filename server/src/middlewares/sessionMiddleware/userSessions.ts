import { createSession, deleteSession, type SessionDatatype } from "../session.js";

export const userSessionsData = new Map<string, Set<string>>();

const MAX_SESSIONS_PER_USER = 2;

const getUserSessions = (userId: string): Set<string> => {
  return userSessionsData.get(userId)!;
};

export const manageUserSessions = (userId: string, sessionId: string, sessionData: SessionDatatype) => {
  const userSessions = getUserSessions(userId);
  console.log("user sessions", userSessions);

  if (userSessions.size >= MAX_SESSIONS_PER_USER) {
    const oldestSessionId = userSessions.values().next().value;
    userSessions.delete(oldestSessionId!);
    deleteSession(oldestSessionId!);
  }

  //   if (!userSessionsData.has(userId)) {
  //     userSessionsData.set(userId, new Set());
  //   }

  createSession(sessionId, sessionData);
  const sessions = userSessionsData.get(userId);
  sessions?.add(sessionId);
};
