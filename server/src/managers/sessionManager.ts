import { redisClient } from "../clients/redisClient.js";
import { EnvConfig } from "../configs/envConfigs.js";
import { USER_SESSION_KEY } from "../constants/redisConstants.js";
import type { RoleType } from "../types/index.js";
import type { SubscriptionTypes } from "../models/userModel.js";


export interface SessionDatatype {
  userId: string;
  role: RoleType;
  isGuest: boolean;
  exp: number;
  deviceFp: string;
  plan: SubscriptionTypes;
}

export class SessionManager {
  private constructor() { }

  static async doesSessionExist(sessionId: string): Promise<boolean> {
    const doesSessionExist = await redisClient.exists(sessionId);
    return doesSessionExist === 1;
  }

  static async createSession(sessionId: string, sessionData: SessionDatatype) {
    await redisClient
      .multi()
      .json.set(`${USER_SESSION_KEY}${sessionId}`, "$", sessionData as unknown as any)
      .expire(`${USER_SESSION_KEY}${sessionId}`, EnvConfig.envs.SESSION_EXPIRATION)
      .exec();
  }

  static async getSession(sessionId: string): Promise<SessionDatatype | null> {
    if (!sessionId) return null;
    const sessionData = await redisClient.json.get(`${USER_SESSION_KEY}${sessionId}`);
    return sessionData as SessionDatatype | null;
  }

  static async deleteSession(sessionId: string) {
    const isSessionDeleted = await redisClient.del(`${USER_SESSION_KEY}${sessionId}`);
    return isSessionDeleted === 1;
  }
}
