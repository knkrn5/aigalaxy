import { rateLimit, type AugmentedRequest } from "express-rate-limit";

export function rateLimitHandler(windowMs: number, limit: number, msg?: string) {
  return rateLimit({
    windowMs,
    limit,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    keyGenerator: (req) => {
      return req.deviceFp;
    },

    handler: (req, res) => {
      const rateLimit = (req as AugmentedRequest).rateLimit;

      const retryAfter = rateLimit?.resetTime
        ? Math.ceil((rateLimit.resetTime.getTime() - Date.now()) / 1000)
        : undefined;

        const min = retryAfter !== undefined ? Math.floor(retryAfter / 60) : undefined;
        const sec = retryAfter !== undefined ? retryAfter % 60 : undefined;

      res.status(429).json(`${msg || "Too many requests."} Please wait ${min !== undefined ? `${min} min and ` : ''}${sec} sec.`);
    },
  });
}
