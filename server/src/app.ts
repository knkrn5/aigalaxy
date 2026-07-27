import { EnvConfig } from "./configs/envConfigs.js";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

//Routers
import { aiRouter } from "./routes/aiRoute.js";
import { authRouter } from "./routes/authRoute.js";
import { accountRouter } from "./routes/accountRoute.js";
import { emailRouter } from "./routes/emailRoute.js";
import { oauthRouter } from "./routes/oauthRouter.js";

import { filesRouter } from "./routes/filesRoute.js";
import "./clients/mongooseClient.js";
import "./clients/redisClient.js";
import { normalizeError } from "./utils/errorNormalizer.js";
import { debateRouter } from "./routes/debateRoute.js";
import { validateSessionMiddleware } from "./middlewares/sessionMiddleware/validateSession.js";
import { initGuestvalidateSessionMiddleware } from "./middlewares/sessionMiddleware/initGuestSession.js";
import { adminRouter } from "./routes/adminRoute.js";
import { validateRoleAccessMiddleware } from "./middlewares/authMiddlewares.js";
import { FilesManager } from "./managers/filesManager.js";
import type { SessionDatatype } from "./managers/sessionManager.js";

const app = express();

const PORT = process.env.PORT || 3000;

// console.log(EnvConfig.envs.ALLOWED_DOMAIN)

declare global {
  namespace Express {
    interface Request {
      fullUrl: string;
      sessionId: string;
      sessionData: SessionDatatype;
    }
  }
}

app.disable("x-powered-by");
app.use((req, res, next) => {
  // res.setHeader("Content-Security-Policy", "default-src 'self'");
  if (req.headers.origin && EnvConfig.envs.ALLOWED_DOMAIN.includes(req.headers.origin)) {
    const corsOptions = {
      origin: req.headers.origin,
      methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
      exposedHeaders: ["x-token-expired", "x-login-success", "x-authenticated", "x-logout-success", "x-auth-type"],
      credentials: true,
    };
    cors(corsOptions)(req, res, next);
  } else {
    next();
  }
});
app.use(express.json({ limit: "2mb", type: ["application/json", "application/csp-report"] }));
app.use(cookieParser(EnvConfig.envs.TOKEN_SECRET));

// app.use((req, res, next) => {
//     console.log(req.query)
//     express.static('public')(req, res, next)
// });

app.use((req, res, next) => {
  const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;
  req.fullUrl = fullUrl;
  console.log("Full URL:", fullUrl);
  next();
});

app.get("/", async (req, res, next) => {
  try {
    res.json("server ok");
  } catch (e) {
    next(e);
  }
});

app.use("/email", emailRouter);
app.use("/auth", authRouter);
app.use("/oauth", oauthRouter);
app.use("/files", filesRouter);
app.use("/ai", initGuestvalidateSessionMiddleware, validateSessionMiddleware, aiRouter);
app.use("/account", validateSessionMiddleware, accountRouter);
app.use("/debate", validateSessionMiddleware, debateRouter);
app.use("/admin", validateSessionMiddleware, adminRouter);

app.post("/csp", async (req: Request, res: Response) => {
  const cspReport = JSON.stringify(req.body, null, 2);
  // console.log("CSP Violation Report:", cspReport);
  await FilesManager.writeAfile(cspReport, ["logs", "csp.log"]);
  res.status(200).send("OK");
});

app.use(async (err: unknown, req: Request, res: Response, next: NextFunction) => {
  console.error("error middleware", err);

  const ne = normalizeError(err);
  // console.log('normalised err', ne);

  const errorDetails = {
    request: {
      method: req.method,
      path: req.originalUrl,
      fullUrl: req.fullUrl,
      ip: req.ip,
      userAgent: req.get("user-agent") || null,
    },
    errDetails: ne,
  };

  // await FilesManager.writeAfile(errorDetails, ["logs", "error.log"]);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(ne.statusCode).json(ne.message);
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.get("/r", (req, res) => {
  // res.writeHead(301, { Location: '/health' });
  // res.end();
  res.redirect(301, "/health");
});

//======================================================

//nested routing
app.get("/blog/:blogid/comment/:commentid", (req, res) => {
  const { blogid, commentid } = req.params;
  res.send(`Blog ID: ${blogid}, Comment ID: ${commentid}`);
});

// Route that matches any single digit (0-9) using a regex parameter
app.get(/^\/(\d)$/, (req, res) => {
  const digit = req.params[0];
  res.send(`Matched single digit: ${digit}`);
});

app.get(["/dir", "/fol"], (req, res) => {
  const type = req.params[0];
  // res.send(`Matched word: ${type}`);
  res.json({ data: true });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
