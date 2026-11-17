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
      // if (existingSub.status === "active") {
      //   return new ApiResponse(400, false, "you already have a subscribtion", null);
      // }

      return new ApiResponse(200, true, "returning existing sub", existingSub.subscriptionId);
    }

    const plan = await planModel.findOne({ planName });
    if (!plan) {
      return new ApiResponse(404, false, "Plan not found", null);
    }

    const trialDays = 7;
    const startAt = Math.floor(
      (Date.now() + trialDays * 24 * 60 * 60 * 1000) / 1000
    );

    const sub = await razorpayClient.subscriptions.create({
      plan_id: plan.planId,
      total_count: 12,
      customer_notify: 1,
      // start_at: startAt,
    });

    const toDate = (ts?: number | null) => (ts ? new Date(ts * 1000) : null);

    await subsModel.create({
      userId,
      planId: plan.planName,
      subscriptionId: sub.id,
      status: sub.status,
      BillingCyclePeriodStart: toDate(sub.start_at),
      BillingCyclePeriodEnd: toDate(sub.end_at),
    });

    return new ApiResponse(200, true, "Subscription created successfully", sub.id);
  }

  public static async verifyPayment(reqBody: SubscriptionWhTypes) {
    const subData = reqBody.payload.subscription.entity;
    console.log("verifypayment called")
    console.dir(reqBody, { depth: null });

    const subId = subData.id;
    const sub = await subsModel.findOne({ subscriptionId: subId });

    if (!sub) {
      return new ApiResponse(404, false, "subscribtion not found", null);
    }

    // if (reqBody.event === "subscription.activated") {
    //   await subsModel.updateOne(
    //     { subscriptionId: subId },
    //     {
    //       $set: {
    //         status: subData.status,
    //         BillingCyclePeriodStart: subData.start_at ? new Date(subData.start_at * 1000) : null,
    //         BillingCyclePeriodEnd: subData.end_at ? new Date(subData.end_at * 1000) : null,
    //         subPeriodStart: subData.current_start ? new Date(subData.current_start * 1000) : null,
    //         subPeriodEnd: subData.current_end ? new Date(subData.current_end * 1000) : null,
    //       },
    //     },
    //   );
    // }

    switch (reqBody.event) {
      case "subscription.charged":
        await subsModel.updateOne(
          { subscriptionId: subId },
          {
            $set: {
              status: subData.status,
              BillingCyclePeriodStart: subData.start_at ? new Date(subData.start_at * 1000) : null,
              BillingCyclePeriodEnd: subData.end_at ? new Date(subData.end_at * 1000) : null,
              subPeriodStart: subData.current_start ? new Date(subData.current_start * 1000) : null,
              subPeriodEnd: subData.current_end ? new Date(subData.current_end * 1000) : null,
            },
          },
        );
        return new ApiResponse(200, true, `${reqBody.event}  Successfully`, null);

      case "subscription.paused":
      case "subscription.resumed":
      case "subscription.cancelled":
        await subsModel.updateOne(
          { subscriptionId: subId },
          { $set: { status: subData.status } },
        );
        return new ApiResponse(200, true, `${reqBody.event}  Successfully`, null);
    }

    console.log("received sub id", subId);
    return new ApiResponse(401, false, "Unkown Event", null);
  }
}
