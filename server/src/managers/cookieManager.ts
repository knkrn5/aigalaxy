import type { CookieOptions, Response } from "express";
import { EnvConfig } from "../configs/envConfigs.js";

export class CookieManager {
  private constructor() {}
  private static readonly isProduction = EnvConfig.envs.NODE_ENV === "prod";

  static setCookie(res: Response, name: string, value: string, options: CookieOptions) {
    res.cookie(name, value, {
      ...options,
      //   domain: ".local.com",
      signed: true,
      httpOnly: true,
      secure: true,
      // sameSite: CookieManager.isProduction ? "none" : "lax",
      sameSite: "none",
    });
  }

  static clearCookie(res: Response, name: string, options?: CookieOptions) {
    res.clearCookie(name, {
      ...options,
      signed: true,
      httpOnly: true,
      secure: CookieManager.isProduction,
      sameSite: CookieManager.isProduction ? "none" : "lax",
    });
  }
}
