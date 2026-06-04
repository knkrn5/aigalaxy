import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { validateSessionMiddleware } from "../middlewares/sessionMiddleware/validateSession.js";

const router = Router();

router.post("/send-otp-email", AuthController.sendOtpEmail);
router.post("/verify-email-otp", AuthController.verifyEmailOtp);
router.post("/login", AuthController.login);
router.post("/register", AuthController.register);
router.post("/logout", validateSessionMiddleware, AuthController.logout);
router.post("/logout-all", validateSessionMiddleware, AuthController.logoutAll);
router.post("/reset-password", AuthController.resetPassword);
router.get("/is-authenticated", validateSessionMiddleware, AuthController.isAuthenticated);

export { router as authRouter };
