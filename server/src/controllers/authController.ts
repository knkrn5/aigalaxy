import mongoose from "mongoose";
import { AuthService } from "../services/authService.js";
import type { Request, Response, NextFunction } from "express";
import { sendOtpEmailSchema, verifyEmailOtpSchema } from "../validators/authValidator.js";

export class AuthController {
  private constructor() {}
  private static readonly isProduction = process.env.NODE_ENV === "production";

  static async sendOtpEmail(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, otpFor } = sendOtpEmailSchema.parse(req.body);
      const result = await AuthService.sendOtpEmail(email, otpFor);

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async verifyEmailOtp(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, enteredOtp } = verifyEmailOtpSchema.parse(req.body);
      const result = await AuthService.verifyEmailOtp(email, enteredOtp);

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { sessionId } = req.signedCookies as { sessionId: string };
      const userdata = req.body;

      const result = await AuthService.register(userdata, false, sessionId);
      if (result.success) {
        // res.setHeader("x-login-success", "true");
        res.setHeader("x-auth-type", "auth");
        res.cookie("sessionId", result.data, {
          signed: true,
          maxAge: 10 * 1000 * 60 * 60,
          secure: AuthController.isProduction,
          httpOnly: true,
          sameSite: AuthController.isProduction ? "none" : "lax",
        });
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
      const { email, password } = req.body;

      const result = await AuthService.login(email, password, false, sessionId);
      if (result.success) {
        // res.setHeader("x-login-success", "true");
        res.setHeader("x-auth-type", "auth");
        res.cookie("sessionId", result.data, {
          signed: true,
          maxAge: 10 * 1000 * 60 * 60,
          secure: AuthController.isProduction,
          httpOnly: true,
          sameSite: AuthController.isProduction ? "none" : "lax",
        });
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

      const result = await AuthService.logout(sessionId, userId);

      // res.setHeader("x-logout-success", "true");
      res.setHeader("x-auth-type", "unauth");
      res.clearCookie("sessionId", {
        signed: true,
        secure: AuthController.isProduction,
        httpOnly: true,
        sameSite: AuthController.isProduction ? "none" : "lax",
      });

      return res.status(result.statusCode).json(result.message);
    } catch (err) {
      next(err);
    }
  }

  static async logoutAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = req.sessionData;

      const result = await AuthService.logoutAll(userId);

      // res.setHeader("x-logout-success", "true");
      res.setHeader("x-auth-type", "unauth");
      res.clearCookie("sessionId", {
        signed: true,
        secure: AuthController.isProduction,
        httpOnly: true,
        sameSite: AuthController.isProduction ? "none" : "lax",
      });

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
      const sessionId = req.sessionId;

      const result = await AuthService.isAuthenticated(sessionId);

      // res.setHeader("x-authenticated", result.data === "authenticated" ? "true" : "false");
      return res.status(result.statusCode).json(result.data);
    } catch (err) {
      next(err);
    }
  }
}
