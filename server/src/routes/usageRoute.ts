import { Router } from "express";
import { UsageController } from "../controllers/usageController.js";


const router = Router();

router.get("/usage", UsageController.getUsage);

export { router as usageRouter };
