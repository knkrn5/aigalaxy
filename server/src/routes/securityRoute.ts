import { Router } from "express";
import { SecurityController } from "../controllers/securityController.js";

const router = Router();

router.post("/csp", SecurityController.reportCsp);
router.get("/csrf", SecurityController.issueCsrf);

export { router as securityRouter };
