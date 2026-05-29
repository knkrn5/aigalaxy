import type { Request, Response, NextFunction } from "express";

export const validateAdminUserMiddleware = (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.isAdmin) {
      return res.status(403).json("Forbidden: Admin access required");
    }
    next();
  } catch (err) {
    next(err);
  }
};
