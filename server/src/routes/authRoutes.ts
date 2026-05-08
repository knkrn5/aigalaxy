import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { sessionMiddleware } from "../middlewares/sessionMiddleware/session.js";

const router = Router();

router.post("/login", AuthController.login);
router.post("/register", AuthController.register);
router.post("/logout", sessionMiddleware, AuthController.logout);
router.post("/logout-all", sessionMiddleware, AuthController.logoutAll);
router.get("/is-authenticated", sessionMiddleware, AuthController.isAuthenticated);

export { router as authRouter };
