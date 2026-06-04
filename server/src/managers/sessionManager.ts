import { redisClient } from "../clients/redisClient.js";

export interface SessionDatatype {
  userId: string;
  role: string;
  isGuest: boolean;
  exp: number;
}

export class SessionManager {
  private constructor() {}

  static async doesSessionExist(sessionId: string): Promise<boolean> {
    const doesSessionExist = await redisClient.exists(sessionId);
    return doesSessionExist === 1;
  }

  static async createSession(sessionId: string, sessionData: SessionDatatype) {
    // cast to any to satisfy RedisJSON type expectation
    await redisClient.json.set(sessionId, "$", sessionData as unknown as any);
  }

  static async getSession(sessionId: string): Promise<SessionDatatype | null> {
    if(!sessionId) return null;
    const sessionData = await redisClient.json.get(sessionId);
    return sessionData as SessionDatatype | null;
  }

  static async deleteSession(sessionId: string) {
    const isSessionDeleted = await redisClient.del(sessionId);
    return isSessionDeleted === 1;
  }
}
