import type { Request, Response, NextFunction } from "express";
import { SecurityService } from "../services/securityService.js";

export const verifyCsrfMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!SecurityService.verifyCsrf(req)) {
    return res.status(403).json("Invalid CSRF token");
  }
  next();
};
