import { rateLimit, type AugmentedRequest } from "express-rate-limit";

export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 3, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
  standardHeaders: "draft-8", // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
  ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
  // store: ... , // Redis, Memcached, etc. See below.
});

/* export const newlimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,

  handler: (req, res, next, options) => {
    const retryAfter = Math.ceil((req.rateLimit.resetTime.getTime() - Date.now()) / 1000);

    res.status(429).json(`Too many requests. Try again in ${retryAfter} seconds.`);
  },
}); */

export const threelimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,

  standardHeaders: "draft-8",
  legacyHeaders: false,

  handler: (req, res) => {
    const rateLimit = (req as AugmentedRequest).rateLimit;

    const retryAfter = rateLimit?.resetTime
      ? Math.ceil((rateLimit.resetTime.getTime() - Date.now()) / 1000)
      : undefined;

    /* res.status(429).json({
      success: false,
      message: `Too many requests. Try again in ${retryAfter} seconds.`,
      retryAfter,
    }); */

    res.status(429).json(`Too many requests. Try again in ${retryAfter} seconds.`);
  },
});
