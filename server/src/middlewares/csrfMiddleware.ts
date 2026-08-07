import type { Request, Response, NextFunction } from "express";
import { CSRFTokenManager } from "../managers/csrfTokenManager.js";

export const verifyCsrfMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!CSRFTokenManager.verifyCsrf(req)) {
    return res.status(403).json("Invalid CSRF token");
  }
  next();
};
