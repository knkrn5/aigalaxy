import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { validateSessionMiddleware } from "../middlewares/sessionMiddleware/validateSession.js";
import { rateLimitHandler } from "../middlewares/rateLimiter.js";

const router = Router();

router.post("/send-otp-email", AuthController.sendOtpEmail);
router.post("/verify-email-otp", AuthController.verifyEmailOtp);
router.post("/login", rateLimitHandler(5 * 60 * 1000, 3), AuthController.login);
router.post("/register", AuthController.register);
router.post("/logout", validateSessionMiddleware, AuthController.logout);
router.post("/logout-all", validateSessionMiddleware, AuthController.logoutAll);
router.post("/reset-password", AuthController.resetPassword);
router.get("/is-authenticated", validateSessionMiddleware, AuthController.isAuthenticated);

export { router as authRouter };
