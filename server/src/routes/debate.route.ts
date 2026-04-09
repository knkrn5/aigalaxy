import { Router } from "express";
import { DebateController } from "../controllers/debate.controller.js";
import { sessionMiddleware } from "../middlewares/session.js";

const router = Router();

router.post("/save-title", sessionMiddleware, DebateController.saveDebateTitle);
router.post("/save-msg", sessionMiddleware, DebateController.saveDebateMsg);

export { router as debateRouter };
