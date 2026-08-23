import type { Request, Response, NextFunction } from "express";
import { OtherValidators } from "../validators/otherValidators.js";

export const deviceFpValidatorMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const deviceFp = OtherValidators.deviceFingerprintSchema.parse(req.headers["x-device-fp"]);

  console.log("received device fingerprint from frontend header", deviceFp);

  if (!deviceFp) {
    return res.status(403).json("Device ID is required");
  } else {
    req.deviceFp = deviceFp;
  }
  next();
};
