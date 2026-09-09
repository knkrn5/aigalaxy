import type { Request, Response, NextFunction } from "express";
import { OtherValidators } from "../validators/otherValidators.js";



const EXCLUDED_PATHS: string[] = ["/" ,"/files/:filename", "/health"];

const pathToRegex = (pattern: string): RegExp => {
  const regexStr = pattern
    .split("/")
    .map((segment) => (segment.startsWith(":") ? "[^/]+" : segment))
    .join("/");
  return new RegExp(`^${regexStr}$`);
};

const excludedPathRegexes = EXCLUDED_PATHS.map(pathToRegex);

const isExcludedPath = (path: string): boolean => excludedPathRegexes.some((regex) => regex.test(path));

export const deviceFpValidatorMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (isExcludedPath(req.path)) {
    return next();
  }

  const deviceFp = OtherValidators.deviceFingerprintSchema.parse(req.headers["x-device-fp"]);

  if (!deviceFp) {
    return res.status(403).json("Device ID is required");
  } else {
    req.deviceFp = deviceFp;
  }
  next();
};
