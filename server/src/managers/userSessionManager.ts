import { redisClient } from "../clients/redisClient.js";
import { EnvConfig } from "../configs/envConfigs.js";
import { USER_SESSIONS_COLLECTION } from "../constants/redisConstants.js";
import { SessionManager, type SessionDatatype } from "./sessionManager.js";
import type { RoleType } from "../types/index.js";
import type { SubscriptionTypes } from "../models/userModel.js";

export const getUserSessions = async (userId: string) => {
  const userSessions = await redisClient.lRange(`${USER_SESSIONS_COLLECTION}${userId}`, 0, -1);
  return userSessions;
};

export const manageUserSessions = async (userId: string, userRole: RoleType, deviceFp: string, plan: SubscriptionTypes) => {
  const userSessions = await getUserSessions(userId);
  console.log("user sessions", userSessions);

  if (userSessions.length >= EnvConfig.envs.MAX_SESSIONS_PER_USER) {
    const sessionIdToDelete = userSessions.at(-1);
    if (sessionIdToDelete) {
      await SessionManager.deleteSession(sessionIdToDelete);
      await redisClient.rPop(`${USER_SESSIONS_COLLECTION}${userId}`);
    }
  }

  const newSessionData: SessionDatatype = {
    userId: userId,
    role: userRole,
    isGuest: false,
    deviceFp: deviceFp,
    exp: Math.floor(Date.now() / 1000 + 60 * 60),
    plan: plan,
  };
  const newSessionId: string = crypto.randomUUID();

  await SessionManager.createSession(newSessionId, newSessionData);
  await redisClient
    .multi()
    .lPush(`${USER_SESSIONS_COLLECTION}${userId}`, newSessionId)
    .expire(`${USER_SESSIONS_COLLECTION}${userId}`, EnvConfig.envs.SESSION_EXPIRATION)
    .exec();
  return newSessionId;
};

export const deleteUserSession = async (userId: string, sessionId: string) => {
  const userSessions = await getUserSessions(userId);
  if (userSessions.includes(sessionId)) {
    await redisClient.lRem(`${USER_SESSIONS_COLLECTION}${userId}`, 0, sessionId);
    await SessionManager.deleteSession(sessionId);
  }
};

export const deleteUserAllSessions = async (userId: string) => {
  const userSessions = await getUserSessions(userId);
  for (const sessionId of userSessions) {
    await SessionManager.deleteSession(sessionId);
  }
  await redisClient.del(`${USER_SESSIONS_COLLECTION}${userId}`);
};
