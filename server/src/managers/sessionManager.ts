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

  static async updateSession(
    sessionId: string,
    updates: Partial<SessionDatatype>,
    // refreshTtl = false
  ): Promise<boolean> {
    const key = `${USER_SESSION_KEY}${sessionId}`;
    const entries = Object.entries(updates).filter(([, v]) => v !==
      undefined);
    if (entries.length === 0) return false;

    const tx = redisClient.multi();
    for (const [field, value] of entries) {
      tx.json.set(key, `$.${field}`, value as any, {
        condition: "XX"
      });
    }
    // if (refreshTtl) {
    //   tx.expire(key, EnvConfig.envs.SESSION_EXPIRATION);
    // }

    const results = (await tx.exec()) as unknown as Array<string | number | null>;
    return results.slice(0, entries.length).every((res) => res === "OK");
  }

  static async refreshSession(sessionId: string, refreshThreshold?: number): Promise<boolean> {
    const key = `${USER_SESSION_KEY}${sessionId}`;

    if (refreshThreshold !== undefined) {
      const ttl = await redisClient.ttl(key);
      if (ttl < 0 || ttl >= refreshThreshold) return false;
    }

    return (await redisClient.expire(key, EnvConfig.envs.SESSION_EXPIRATION)) === 1;
  }

  static async deleteSession(sessionId: string) {
    const isSessionDeleted = await redisClient.del(`${USER_SESSION_KEY}${sessionId}`);
    return isSessionDeleted === 1;
  }
}
