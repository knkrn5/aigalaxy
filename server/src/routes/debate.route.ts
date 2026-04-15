import { Router } from "express";
import { DebateController } from "../controllers/debate.controller.js";
import { sessionMiddleware } from "../middlewares/session.js";

const router = Router();

router.post("/save-title", DebateController.saveDebateTitle);
router.post("/save-msg", DebateController.saveDebateMsg);
router.get("/titles", DebateController.getDebateTitles);
router.get("/msgs/:debateId", DebateController.getDebateMsgs);

export { router as debateRouter };
