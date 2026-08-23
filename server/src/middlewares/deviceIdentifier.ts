import type { Request, Response, NextFunction } from "express";
import { randomUUID } from "node:crypto";
import { EnvConfig } from "../configs/envConfigs.js";


export const deviceidentifierMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const deviceFp = req.headers["x-device-fp"] as string | undefined;
  //   const deviceID = req.cookies?.["deviceId"] as string | undefined;

  console.log("received device fingerprint from frontend header", deviceFp);

  if (!deviceFp) {
    const newDeviceID = randomUUID();
    // res.setHeader("x-device-id", newDeviceID);
    // res.cookie("deviceId", newDeviceID, {
    //   maxAge: EnvConfig.envs.SESSION_EXPIRATION * 1000,
    // });
    return res.status(403).json("Invalid device ID");
  } else {
    req.deviceFp = deviceFp;
  }
  next();
};
