
import { Router } from "express";
import { RazorpayController } from "../controllers/razorpayController.js";


const router = Router();

router.post("/verify-payment", RazorpayController.verifyPayment);

export { router as webhooksRouter };
