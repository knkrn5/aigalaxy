import "./configs/envConfig.js";
import express from "express";
// import { envConfig } from "./configs/env.config.js";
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
import mongoose from "mongoose";
import { userModel } from "./models/userModel.js";
import crypto from "crypto";
import jwt from "./utils/customJwt.js";
import { FilesManager } from "./utils/filesManager.js";
import { AppError } from "./dtos/appError.js";
import { normalizeError } from "./utils/errorNormalizer.js";
import { debateRouter } from "./routes/debateRoute.js";
import { sessionMiddleware } from "./middlewares/sessionMiddleware/validateSession.js";
import { initGuestSessionMiddleware } from "./middlewares/sessionMiddleware/initGuestSession.js";
import { sessionModel } from "./models/sessionModel.js";
import type { SessionDatatype } from "./middlewares/sessionMiddleware/validateSession.js";
import { adminRouter } from "./routes/adminRoute.js";
import { validateRoleAccessMiddleware } from "./middlewares/authMiddlewares.js";
import { EnvConfig } from "./configs/envConfig.js";


const app = express();

const PORT = process.env.PORT || 3000;

// await connectMongoDb("auth");
// const data = await sessionModel.create({});
// console.log("session data", data, data.id);

declare global {
  namespace Express {
    interface Request {
      fullUrl: string;
      sessionId: string;
      sessionData: SessionDatatype;
    }
  }
}

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.10:5173",
];

app.disable("x-powered-by");
app.use((req, res, next) => {
  if (req.headers.origin && allowedOrigins.includes(req.headers.origin)) {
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
app.use(express.json({ limit: "2mb" }));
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
  // next(new Error('test error', {cause: 'testing error cause'}));
  // next('plain text error');
  // next({name: 'obj error', message: 'error in obj', err: 'unknow', msg: 'test' });
  // next([1, 2, 3]);
});

app.get("/", async (req, res, next) => {
  try {
    res.json("server ok");
  } catch (e) {
    next(e);
  }
});

app.use("/auth", authRouter);
app.use("/files", filesRouter);
app.use("/ai", initGuestSessionMiddleware, sessionMiddleware, aiRouter);
app.use("/account", sessionMiddleware, accountRouter);
app.use("/debate", sessionMiddleware, debateRouter);
app.use("/email", emailRouter);
app.use("/oauth", oauthRouter);
app.use("/admin", sessionMiddleware, validateRoleAccessMiddleware(["admin", "manager"]), adminRouter);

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

  await FilesManager.writeAfile(errorDetails, ["logs", "error.log"]);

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
