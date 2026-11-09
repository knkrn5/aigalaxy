import { razorpayClient } from "../clients/razorpayClient.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { planModel } from "../models/plansModel.js";
import { subsModel } from "../models/subsModel.js";


export class RazorpayService {
  private constructor() {}

  public static async createSub(userId: string,  planName: string) {
    const plan = await planModel.findOne({ planName });
    if (!plan) {
      return new ApiResponse(404, false, "Plan not found", null);
    }

    const sub = await razorpayClient.subscriptions.create({
      plan_id: plan.planId,
      total_count: 12,
      customer_notify: 1,
    });

    await subsModel.create({
      userId,
      planId: plan.planName,
      subscriptionId: sub.id,
      status: sub.status,
      currentPeriodStart: new Date(sub.data.current_start),
      currentPeriodEnd: new Date(sub.data.current_end),
    });

    return new ApiResponse(200, true, "Subscription created successfully", sub);
  }
}
