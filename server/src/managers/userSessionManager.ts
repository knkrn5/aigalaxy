import { redisClient } from "../clients/redisClient.js";
import { EnvConfig } from "../configs/envConfigs.js";
import { SessionManager, type SessionDatatype } from "./sessionManager.js";


// const MAX_SESSIONS_PER_USER = 2;

export const getUserSessions = async (userId: string) => {
  const userSessions = await redisClient.lRange(userId, 0, -1);
  return userSessions;
};

export const manageUserSessions = async (userId: string, userRole: string) => {
  const userSessions = await getUserSessions(userId);
  console.log("user sessions", userSessions);

  if (userSessions.length >= EnvConfig.envs.MAX_SESSIONS_PER_USER) {
    const sessionIdToDelete = userSessions.at(-1);
    if (sessionIdToDelete) {
      await SessionManager.deleteSession(sessionIdToDelete);
      await redisClient.rPop(userId);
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
  await redisClient.lPush(userId, newSessionId);
  return newSessionId;
};

export const deleteUserSession = async (userId: string, sessionId: string) => {
  const userSessions = await getUserSessions(userId);
  if (userSessions.includes(sessionId)) {
    await redisClient.lRem(userId, 0, sessionId);
    await SessionManager.deleteSession(sessionId);
  }
};

export const deleteUserAllSessions = async (userId: string) => {
  const userSessions = await getUserSessions(userId);
  for (const sessionId of userSessions) {
    await SessionManager.deleteSession(sessionId);
  }
  await redisClient.del(userId);
};
