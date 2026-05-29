import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { sessionMiddleware } from "../middlewares/sessionMiddleware/validateSession.js";

const router = Router();

router.post("/send-otp-email", AuthController.sendOtpEmail);
router.post("/verify-email-otp", AuthController.verifyEmailOtp);
router.post("/login", AuthController.login);
router.post("/register", AuthController.register);
router.post("/logout", sessionMiddleware, AuthController.logout);
router.post("/logout-all", sessionMiddleware, AuthController.logoutAll);
router.post("/reset-password", AuthController.resetPassword);
router.get("/is-authenticated", sessionMiddleware, AuthController.isAuthenticated);

export { router as authRouter };
