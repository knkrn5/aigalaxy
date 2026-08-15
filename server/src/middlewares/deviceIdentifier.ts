import type { Request, Response, NextFunction } from "express";

export const deviceidentifierMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const deviceID = req.cookies.deviceID;
  if (!deviceID) {
    return res.status(403).json("Invalid device ID");
  }
  next();
};
