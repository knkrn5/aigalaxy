import { Router } from "express";
import { OauthController } from "../controllers/oauthController.js";

const router = Router();

router.post("/google", OauthController.GoogleOAuth);

export { router as oauthRouter };