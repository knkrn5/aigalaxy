import Razorpay from "razorpay";
import { EnvConfig } from "../configs/envConfigs.js";


export const rpi = new Razorpay({
  key_id: "YOUR_KEY_ID",
  key_secret: "YOUR_KEY_SECRET",
});
