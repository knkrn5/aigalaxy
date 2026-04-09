import { Router } from "express";
import { AccountController } from "../controllers/account.controller.js";
import { sessionMiddleware } from "../middlewares/session.js";

const router = Router();

router.get("/profile", sessionMiddleware, AccountController.getAccountDetails);

export { router as accountRouter };
