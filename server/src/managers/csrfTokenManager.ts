import crypto from "node:crypto";
import type { Request, Response } from "express";
import { FilesManager } from "../managers/filesManager.js";
import { CookieManager } from "../managers/cookieManager.js";

export class CSRFTokenManager {
  private constructor() {}

  static readonly CSRF_COOKIE = "csrfToken";
  static readonly CSRF_HEADER = "x-csrf-token";

  static generateCsrfToken(): string {
    return crypto.randomBytes(32).toString("hex");
  }

  static setCsrfCookie(req: Request, res: Response, token?: string): string {
    // console.log("session check in csrf from req", req.sessionData.userId)
    const csrfToken = token ?? CSRFTokenManager.generateCsrfToken();
    CookieManager.setCookie(res, CSRFTokenManager.CSRF_COOKIE, csrfToken, {
      httpOnly: false,
      signed: false,
      maxAge: 10 * 1000 * 60 * 60,
    });
    return csrfToken;
  }

  static clearCsrfCookie(res: Response): void {
    CookieManager.clearCookie(res, CSRFTokenManager.CSRF_COOKIE);
  }

  static verifyCsrf(req: Request): boolean {
    const cookieToken = req.cookies?.[CSRFTokenManager.CSRF_COOKIE] as string | undefined;
    const headerToken = req.get(CSRFTokenManager.CSRF_HEADER) ?? undefined;
    const bodyToken =
      typeof req.body?.csrfToken === "string"
        ? req.body.csrfToken
        : typeof req.body?._csrf === "string"
          ? req.body._csrf
          : undefined;

    const submitted = headerToken || bodyToken;
    if (!cookieToken || !submitted || cookieToken.length !== submitted.length) {
      return false;
    }

    return crypto.timingSafeEqual(Buffer.from(cookieToken), Buffer.from(submitted));
  }

}
