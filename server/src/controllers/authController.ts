import { AuthService } from "../services/authService.js";
import type { Request, Response, NextFunction } from "express";
import { AuthValidator } from "../validators/authValidator.js";
import { CookieManager } from "../managers/cookieManager.js";
import { CSRFTokenManager } from "../managers/csrfTokenManager.js";
import { EnvConfig } from "../configs/envConfigs.js";

export class AuthController {
  private constructor() {}

  static async sendOtpEmail(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, otpFor } = AuthValidator.sendOtpEmailSchema.parse(req.body);
      const result = await AuthService.sendOtpEmail(email, otpFor);

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async verifyEmailOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, enteredOtp } = AuthValidator.verifyEmailOtpSchema.parse(req.body);
      const result = await AuthService.verifyEmailOtp(email, enteredOtp);

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { sessionId } = req.signedCookies as { sessionId: string };
      const userdata = AuthValidator.registerSchema.parse({ ...req.body, oauth: false });
      const deviceFp = req.deviceFp;
      // const userdata = req.body;

      const result = await AuthService.register(userdata, sessionId, deviceFp);
      if (result.success) {
        res.setHeader("x-auth-type", "auth");
        CookieManager.setCookie(res, "sessionId", result.data, {
          maxAge: EnvConfig.envs.SESSION_EXPIRATION * 1000,
        });
        CSRFTokenManager.setCsrfCookie(req, res);
      }

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      if (err && typeof err === "object" && "code" in err && typeof err.code === "number") {
        if (err.code === 121) {
          // console.dir(err, { depth: null });

          let errMsg: string = "Validation error: Invalid input";

          const e = err as {
            errInfo?: {
              details?: {
                schemaRulesNotSatisfied: Array<{
                  operatorName: string;
                  missingProperties?: string[];
                  propertiesNotSatisfied?: Array<{
                    propertyName: string;
                    description: string;
                    details: unknown;
                  }>;
                }>;
              };
            };
          };

          for (const rule of e.errInfo?.details?.schemaRulesNotSatisfied ?? []) {
            if (rule.operatorName === "required") {
              const missingProp = rule.missingProperties ? rule.missingProperties.join(", ") : "unknown";
              errMsg = `Validation error: Missing required field(s): ${missingProp}`;
              break;
            }

            if (rule.operatorName === "properties") {
              for (const prop of rule.propertiesNotSatisfied ?? []) {
                if (prop.propertyName) {
                  errMsg = `Validation error: Field "${prop.propertyName}" ${prop.description}`;
                }
                break;
              }
            }
          }

          return res.status(400).json(errMsg);
        }

        if (err.code === 11000) {
          const e = err as {
            keyPattern?: Record<string, number>;
            keyValue?: Record<string, unknown>;
          };

          const field = Object.keys(e.keyPattern ?? {})[0];
          const value = field ? e.keyValue?.[field] : undefined;

          const msg =
            field && value !== undefined ? `${field} "${String(value)}" already exists` : "Duplicate key error";
          return res.status(409).json(msg);
        }
      }

      next(err);
    }
  }

  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { sessionId } = req.signedCookies as { sessionId: string };
      const { email, password } = AuthValidator.credentialLoginSchema.parse({ ...req.body, oauth: false });
      const deviceFp = req.deviceFp;
      console.log("devicefb from contrller", deviceFp);

      const result = await AuthService.login({ oauth: false, email, password }, sessionId, deviceFp);
      if (result.success) {
        res.setHeader("x-auth-type", "auth");
        CookieManager.setCookie(res, "sessionId", result.data, {
          maxAge: EnvConfig.envs.SESSION_EXPIRATION * 1000,
        });
        CSRFTokenManager.setCsrfCookie(req, res);
      }

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async logout(req: Request, res: Response, next: NextFunction) {
    try {
      const sessionId = req.sessionId;
      const { userId } = req.sessionData;

      const result = await AuthService.logout(userId, sessionId);

      res.setHeader("x-auth-type", "unauth");
      CookieManager.clearCookie(res, "sessionId");
      CSRFTokenManager.clearCsrfCookie(res);

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async logoutAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;

      const result = await AuthService.logout(userId);

      res.setHeader("x-auth-type", "unauth");
      CookieManager.clearCookie(res, "sessionId");
      CSRFTokenManager.clearCsrfCookie(res);

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, enteredOtp, newPassword } = req.body;

      const result = await AuthService.resetPassword(email, enteredOtp, newPassword);
      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async isAuthenticated(req: Request, res: Response, next: NextFunction) {
    try {
      // const sessionId = req.sessionId;

      const result = await AuthService.isAuthenticated();

      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
