import { Router } from "express";
import { AccountController } from "../controllers/account.controller.js";

const router = Router();

router.get("/profile", AccountController.getAccountDetails);

export default router;
