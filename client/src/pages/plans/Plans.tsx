import React, { useState } from "react";
import { globalAxios } from "../../api/axiosInterceptor";
import { paymentHandler } from "../../utils/razorpayUi";

const tiers = [
  {
    tier: "basic",
    name: "basic",
    monthlyId: "basic_monthly",
    yearlyId: "basic_yearly",
    monthlyAmount: 19900,
    yearlyAmount: 214920,
  },
  {
    tier: "plus",
    name: "Plus",
    monthlyId: "plus_monthly",
    yearlyId: "plus_yearly",
    monthlyAmount: 49900,
    yearlyAmount: 538920,
  },
];

const YEARLY_DISCOUNT_PERCENT = 10;

const formatPrice = (amountPaise: number) => {
  return (amountPaise / 100).toLocaleString("en-IN");
};

const monthlyEquivalent = (yearlyAmountPaise: number) => {
  return Math.round(yearlyAmountPaise / 100 / 12).toLocaleString("en-IN");
};

async function createSub(planName: string) {
  console.log("plan id", planName);
  try {
    const res = await globalAxios.post("/pg/create-sub", {
      planName: planName,
    });

    const data = res.data;
    const sub_id = data.data.id;
    console.log("sub id", sub_id);

    await paymentHandler(sub_id);
    console.log("data from sub req ", data);
  } catch (error) {
    console.error("Error creating subscription:", error);
  }
}

export default function Plans() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const isYearly = billingPeriod === "yearly";

  return (
    <section className="h-full overflow-y-auto bg-linear-primary py-8 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-Bitcount-Grid-Double font-bold text-primary">Choose Your Plan</h1>
        <p className="mt-3 text-secondary">Pick a plan that fits your needs. Cancel anytime.</p>

        {/* Billing period toggle */}
        <div className="mt-8 inline-flex items-center rounded-full bg-tertiary p-1 shadow-primary">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
              !isYearly ? "bg-secondary text-primary shadow-primary" : "text-secondary hover-text-primary"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod("yearly")}
            className={`cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
              isYearly ? "bg-secondary text-primary shadow-primary" : "text-secondary hover-text-primary"
            }`}
          >
            Yearly
            <span className="ml-1.5 text-xs font-bold text-blue-500">-{YEARLY_DISCOUNT_PERCENT}%</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 max-w-3xl mx-auto">
          {tiers.map((plan) => {
            const isPro = plan.tier === "pro";

            return (
              <div
                key={plan.tier}
                className={`relative flex flex-col rounded-2xl p-8 text-left shadow-primary border transition-all duration-300 hover:-translate-y-1 ${
                  isPro
                    ? "bg-tertiary text-primary border-primary ring-2 ring-primary"
                    : "bg-secondary text-primary border-secondary"
                }`}
              >
                {isPro && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary text-primary px-4 py-1 text-xs font-semibold shadow-primary">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center justify-between">
                  <h3 className={`text-lg font-semibold ${isPro ? "font-Archivo-Black" : ""}`}>{plan.name}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                      isPro ? "bg-secondary text-secondary" : "bg-tertiary text-secondary"
                    }`}
                  >
                    {billingPeriod}
                  </span>
                </div>

                <div className="mt-6">
                  <span className="text-4xl font-extrabold tracking-tight">
                    ₹{formatPrice(isYearly ? plan.yearlyAmount : plan.monthlyAmount)}
                  </span>
                  <p className="mt-1 text-sm text-secondary">per {isYearly ? "year" : "month"}</p>
                  {isYearly && (
                    <p className="mt-1 text-xs text-secondary">≈ ₹{monthlyEquivalent(plan.yearlyAmount)}/month</p>
                  )}
                </div>

                <div className="mt-auto pt-8">
                  <button
                    onClick={() => {
                      if (isYearly) {
                        createSub(plan.yearlyId);
                      } else {
                        createSub(plan.monthlyId);
                      }
                    }}
                    className={`w-full cursor-pointer rounded-xl py-3 px-4 font-bold transition-colors duration-300 init-button ${
                      isPro
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "bg-primary text-primary hover-bg-primary border border-secondary"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
