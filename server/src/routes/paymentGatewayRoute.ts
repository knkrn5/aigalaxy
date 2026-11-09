import { Router } from "express";
import { RazorpayController } from "../controllers/razorpayController.js";


const router = Router();

router.post("/create-sub", RazorpayController.createSub);

export { router as paymentGatewayRouter };
