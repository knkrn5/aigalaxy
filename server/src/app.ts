import './configs/env.config.js';
import express from 'express';
// import { envConfig } from "./configs/env.config.js";
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { aiRouter } from './routes/ai.routes.js';
import authrouter from './routes/auth.routes.js';

import { filesRouter } from './routes/files.routes.js';
import { connectMongoDb } from './clients/mongoose.js';
import mongoose from 'mongoose';
import { userModel } from './models/user.model.js';
import crypto from 'crypto';
import jwt from './utils/customJwt.js';
import { sessions } from './middlewares/session.js';
import { FilesManager } from './utils/filesManager.js';
import { AppError } from './dtos/appError.js';
import { normalizeError } from './utils/errorNormalizer.js';

const app = express();

const PORT = process.env.PORT || 3000;

await connectMongoDb('auth');

/* const con = mongoose.connection.useDb('auth');
// con.name

console.log(con.name); */
// console.log(mongoose.connection.name);

declare global {
  namespace Express {
    interface Request {
      // db: typeof db;
      fullUrl: string;
    }
  }
}

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.10:5173'
];

app.disable('x-powered-by');
app.use((req, res, next) => {
  if (req.headers.origin && allowedOrigins.includes(req.headers.origin)) {
    const corsOptions = {
      origin: req.headers.origin,
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      exposedHeaders: ['test'],
      credentials: true
    };
    cors(corsOptions)(req, res, next);
  } else {
    next();
  }
});
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser('karan@12345'));

// app.use((req, res, next) => {
//     console.log(req.query)
//     express.static('public')(req, res, next)
// });

app.use((req, res, next) => {
  const fullUrl = `${req.protocol}://${req.get('host')}${req.originalUrl}`;
  req.fullUrl = fullUrl;
  console.log('Full URL:', fullUrl);
  next();
  // next(new Error('test error', {cause: 'testing error cause'}));
  // next('plain text error');
  // next({name: 'obj error', message: 'error in obj', err: 'unknow', msg: 'test' });
  // next([1, 2, 3]);
});

app.use('/test', (req, res, next) => {
  console.log('middleware ran for test route');
  next();
});

app.get('/', async (req, res, next) => {
  let { sessionId } = req.signedCookies;
  try {
    if (!sessionId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    console.log('sessionid: ', sessionId);
    console.log('sessions data', sessions);

    // const sessionEntry = sessions.find((s) => Object.prototype.hasOwnProperty.call(s, sessionId.trim()));
    // const sessionData = sessionEntry?.[sessionId.trim()];

    const sessionData = sessions.find((s) => s[sessionId])?.[sessionId];

    console.log('specific session data', sessionData);

    if (!sessionData) {
      res.status(401).json({ error: 'Unauthorized session data not found' });
      return;
    }
    // token = JSON.parse(Buffer.from(token, 'base64url').toString('utf-8'));

    if (parseInt(sessionData.exp, 16) <= Math.floor(Date.now() / 1000)) {
      res.clearCookie('sessionId');
      res.status(401).json({ error: 'Session expired' });
      return;
    }

    // const data = await req.db.collection('members').findOne();
    const data = await userModel.findOne({ email: sessionData.email });

    res.json({ email: sessionData.email, data });
  } catch (e) {
    next(e);
  }
});

app.use('/auth', authrouter);
app.use('/files', filesRouter);
app.use('/ai', aiRouter);

app.use(async (err: unknown, req: Request, res: Response, next: NextFunction) => {
  console.error('error middleware', err);

  const ne = normalizeError(err);
  // console.log('normalised err', ne);

  const errorDetails = {
    request: {
      method: req.method,
      path: req.originalUrl,
      fullUrl: req.fullUrl,
      ip: req.ip,
      userAgent: req.get('user-agent') || null
    },
    errDetails: ne
  };

  await FilesManager.writeAfile(errorDetails, ['logs', 'error.log']);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(ne.statusCode).json(ne.message);
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.get('/r', (req, res) => {
  // res.writeHead(301, { Location: '/health' });
  // res.end();
  res.redirect(301, '/health');
});

//======================================================

//nested routing
app.get('/blog/:blogid/comment/:commentid', (req, res) => {
  const { blogid, commentid } = req.params;
  res.send(`Blog ID: ${blogid}, Comment ID: ${commentid}`);
});

// Route that matches any single digit (0-9) using a regex parameter
app.get(/^\/(\d)$/, (req, res) => {
  const digit = req.params[0];
  res.send(`Matched single digit: ${digit}`);
});

app.get(['/dir', '/fol'], (req, res) => {
  const type = req.params[0];
  // res.send(`Matched word: ${type}`);
  res.json({ data: true });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
