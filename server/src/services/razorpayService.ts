import Razorpay from "razorpay";
import { razorpayClient } from "../clients/razorpayClient.js";
import { EnvConfig } from "../configs/envConfigs.js";
import { ApiResponse } from "../dtos/apiResponse.js";
import { planModel } from "../models/plansModel.js";
import { subsModel } from "../models/subsModel.js";
import { UsageManager } from "../managers/usageManager.js";
import { userModel, type SubscriptionTypes } from "../models/userModel.js";
import type { SubscriptionWhTypes } from "../types/index.js";

export class RazorpayService {
  private constructor() { }

  public static async createSub(userId: string, planName: string) {


    const existingSub = await subsModel.findOne({ userId, planId: planName });

    if (existingSub) {
      // if (existingSub.status === "active") {
      //   return new ApiResponse(400, false, "you already have a active subscribtion", null);
      // }

      const user = await userModel.findById(existingSub.userId);
      if (!user) {
        return new ApiResponse(200, true, "linked user no longer exists", null);
      }
      if (user.plan !== "free") {
        return new ApiResponse(400, false, "you already have a active subscribtion", null);
      }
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

  public static async verifyPayment(
    reqBody: SubscriptionWhTypes,
    rawBody?: string,
    signature?: string,
  ) {
    if (!rawBody || !signature) {
      return new ApiResponse(400, false, "Missing webhook payload or signature", null);
    }

    const isValidSignature = Razorpay.validateWebhookSignature(
      rawBody,
      signature,
      EnvConfig.envs.RP_WP_SECRET,
    );

    if (!isValidSignature) {
      return new ApiResponse(401, false, "Invalid webhook signature", null);
    }

    const subData = reqBody.payload.subscription.entity;
    console.log("verifypayment called")
    // console.dir(reqBody, { depth: null });

    const subId = subData.id;
    const sub = await subsModel.findOne({ subscriptionId: subId });

    if (!sub) {
      console.warn(`Subscription ${subId} was not found; webhook event ignored`);
      return new ApiResponse(200, true, "Subscription not found; event ignored", null);
    }

    const plan = sub.planId.split("_")[0]?.trim().toLowerCase() as SubscriptionTypes;
    const user = await userModel.findById(sub.userId);
    if (!user) {
      console.warn(`Subscription ${subId} references a deleted user: ${sub.userId}`);
      return new ApiResponse(200, true, "linked user no longer exists", null);
    }


    switch (reqBody.event) {
      case "subscription.charged": {
        // Reset quota only on a new billing cycle: a duplicate/retry webhook for the
        // same cycle has the same current_start as the stored subPeriodStart.
        const newPeriodStart = subData.current_start ? new Date(subData.current_start * 1000) : null;
        const isNewCycle = !sub.subPeriodStart || sub.subPeriodStart.getTime() !== newPeriodStart?.getTime();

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


        user.plan = plan;
        user.subscriptionId = subId;
        await user.save();

        if (isNewCycle) {
          await UsageManager.resetUserUsage(sub.userId, plan);
        } else {
          console.info(`Duplicate subscription.charged for cycle starting ${newPeriodStart?.toISOString()}; quota not reset`);
        }
        return new ApiResponse(200, true, `${reqBody.event}  Successfully`, null);
      }

      case "subscription.paused":
      case "subscription.resumed":
      case "subscription.cancelled":
        await subsModel.updateOne(
          { subscriptionId: subId },
          { $set: { status: subData.status } },
        );
        return new ApiResponse(200, true, `${reqBody.event}  Successfully`, null);
    }

    return new ApiResponse(200, true, "Unhandled event ignored", null);
  }
}
