import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { sessionMiddleware } from "../middlewares/session.js";

const router = Router();

router.post("/login", AuthController.login);
router.post("/register", AuthController.register);
router.get("/logout", sessionMiddleware, AuthController.logout);
router.get("/is-authenticated", sessionMiddleware, AuthController.isAuthenticated);
router.get("/logout-all", sessionMiddleware, AuthController.logoutAll);

export { router as authRouter };
