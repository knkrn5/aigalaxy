import { Router } from "express";
import { DebateController } from "../controllers/debateController.js";

const router = Router();

// router.post("/save-title", DebateController.saveDebateTitle);
router.post("/save-msg", DebateController.saveDebateMsg);
router.get("/title/:debateId", DebateController.getDebateTitle);
router.get("/titles", DebateController.getDebateTitles);
router.get("/msgs/:debateId", DebateController.getDebateMsgs);
router.delete("/:debateId", DebateController.deleteDebate);

export { router as debateRouter };