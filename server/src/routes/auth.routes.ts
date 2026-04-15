import { Router } from "express";
import { createReadStream, createWriteStream, statSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
// import userData from '../../userDb.json' with { type: 'json' };
import { unlink, writeFile } from "node:fs/promises";
import multer from "multer";
import mongoose from "mongoose";
import { userModel } from "../models/user.model.js";
import crypto from "crypto";
import jwt from "../utils/customJwt.js";
import { Hash } from "../utils/hash.js";
import bcrypt from "bcrypt";
import { AuthController } from "../controllers/auth.controller.js";
import { sessionMiddleware } from "../middlewares/session.js";

// import { mc } from '../clients/mongodb.js';

const upload = multer({
  storage: multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "public");
    },
    filename: function (req, file, cb) {
      const id = crypto.randomUUID();
      const ext = path.extname(file.originalname);
      cb(null, `${id}${ext}`);
      // req.on("data", (chunk) => {
      //     // console.log(chunk.toString());
      //     console.log("data receiving");
      // })
    },
  }),
});

// const upload = multer({ "dest": "./public" });

// const typedUserData = userData as Array<{
//   Name: string;
//   Email: string;
//   Password: string;
// }>;

const router = Router();

router.post("/login", AuthController.login);
router.post("/register", AuthController.register);
router.put("/update", upload.none(), AuthController.update);
router.post("/logout", AuthController.logout);
router.get("/is-authenticated", sessionMiddleware, AuthController.isAuthenticated);

export default router;
