import Razorpay from "razorpay";
import { EnvConfig } from "../configs/envConfigs.js";


export const razorpayClient = new Razorpay({
  key_id: EnvConfig.envs.RP_KEY_ID,
  key_secret: EnvConfig.envs.RP_KEY_SECRET,
});
