import { razorpayClient } from "../clients/razorpayClient.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { planModel } from "../models/plansModel.js";
import { subsModel } from "../models/subsModel.js";
import type { SubscriptionWhTypes } from "../types/index.js";


export class RazorpayService {
  private constructor() { }

  public static async createSub(userId: string, planName: string) {


    const existingSub = await subsModel.findOne({ userId, planId: planName });

    if (existingSub) {
      return new ApiResponse(200, true, "returning existing sub", existingSub.subscriptionId);
    }

    const plan = await planModel.findOne({ planName });
    if (!plan) {
      return new ApiResponse(404, false, "Plan not found", null);
    }

    const sub = await razorpayClient.subscriptions.create({
      plan_id: plan.planId,
      total_count: 12,
      customer_notify: 1,
    });

    const toDate = (ts?: number | null) => (ts ? new Date(ts * 1000) : null);

    await subsModel.create({
      userId,
      planId: plan.planName,
      subscriptionId: sub.id,
      status: sub.status,
      currentPeriodStart: toDate(sub.start_at),
      currentPeriodEnd: toDate(sub.end_at),
    });

    return new ApiResponse(200, true, "Subscription created successfully", sub.id);
  }

  public static async verifyPayment(reqBody: SubscriptionWhTypes) {
    console.log("verifypayment called")
    const sub = reqBody.payload.subscription.entity;
    const subId = sub.id;
    console.log("received sub id", subId)
    return subId;
  }
}
