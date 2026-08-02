import type { CookieOptions, Response } from "express";

export class CookieManager {
  private constructor() {}
  private static readonly isProduction = process.env.NODE_ENV === "production";

  static setCookie(res: Response, name: string, value: string, options: CookieOptions) {
    res.cookie(name, value, {
      ...options,
      secure: CookieManager.isProduction,
      signed: true,
      httpOnly: true,
      sameSite: CookieManager.isProduction ? "none" : "lax",
    });
  }

  static clearCookie(res: Response, name: string, options?: CookieOptions) {
    res.clearCookie(name, {
      ...options,
      secure: CookieManager.isProduction,
      signed: true,
      httpOnly: true,
      sameSite: CookieManager.isProduction ? "none" : "lax",
    });
  }
}
