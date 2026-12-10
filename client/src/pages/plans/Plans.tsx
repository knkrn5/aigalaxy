import { useState } from "react";
import { paymentHandler, type PaymentPrefill } from "../../utils/razorpayUi";
import { createSub } from "../../api/paymentApi";
import toast from "react-hot-toast";
import { useAppSelector } from "../../stores/storeHook";

const tiers = [
  {
    tier: "free",
    name: "Free",
    monthlyId: "free",
    yearlyId: "free",
    monthlyAmount: 0,
    yearlyAmount: 0,
    isFree: true,
    limits: ["10 AI requests", "5,000 tokens"],
  },
  {
    tier: "basic",
    name: "basic",
    monthlyId: "basic_monthly",
    yearlyId: "basic_yearly",
    monthlyAmount: 19900,
    yearlyAmount: 214920,
    isFree: false,
    limits: ["50 AI requests", "10,000 tokens"],
  },
  {
    tier: "plus",
    name: "Plus",
    monthlyId: "plus_monthly",
    yearlyId: "plus_yearly",
    monthlyAmount: 49900,
    yearlyAmount: 538920,
    isFree: false,
    limits: ["100 AI requests", "20,000 tokens"],
  },
];

const YEARLY_DISCOUNT_PERCENT = 10;

const formatPrice = (amountPaise: number) => {
  return (amountPaise / 100).toLocaleString("en-IN");
};

const monthlyEquivalent = (yearlyAmountPaise: number) => {
  return Math.round(yearlyAmountPaise / 100 / 12).toLocaleString("en-IN");
};

async function createSuscribtion(planName: string, prefill: PaymentPrefill) {
  const res = await createSub(planName)
  if (res.success) {
    await paymentHandler((res.message), prefill)
  } else {
    console.log("failed to create subscription", res.message);
    toast.error(res.message);
  }
}

export default function Plans() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const isYearly = billingPeriod === "yearly";
  const [isPaymentProcessing, setIsPaymentProcessing] = useState<boolean>(false)
  const { plan: currentPlan, authType, firstName, lastName, email } = useAppSelector((state) => state.user);


  return (
    <section className="h-full min-h-0 overflow-y-auto bg-primary px-5 py-3 sm:px-8 sm:py-4 lg:px-16 lg:py-5">
      <div className="mx-auto w-full max-w-5xl border-3 border-primary bg-secondary px-6 py-7 text-center text-primary shadow-primary sm:px-10 sm:py-8">
        <h1 className="mt-2 font-Archivo-Black text-4xl leading-none tracking-tighter uppercase sm:text-6xl">Choose Your Plan</h1>

        {/* Billing period toggle */}
        <div className="mt-6 inline-flex items-center border-2 border-primary bg-tertiary p-1 shadow-primary">
          <button
            onClick={() => setBillingPeriod("monthly")}
            className={`cursor-pointer px-5 py-2 font-Oswald text-sm font-bold tracking-wide transition-transform duration-150 ${!isYearly ? "bg-primary-inverted text-[var(--bg-primary)]" : "text-secondary hover-bg-secondary hover-text-primary"

              }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod("yearly")}
            className={`cursor-pointer px-5 py-2 font-Oswald text-sm font-bold tracking-wide transition-transform duration-150 ${isYearly ? "bg-primary-inverted text-[var(--bg-primary)]" : "text-secondary hover-bg-secondary hover-text-primary"
              }`}
          >
            Yearly
            <span className="ml-1.5 text-xs font-Archivo-Black">-{YEARLY_DISCOUNT_PERCENT}%</span>
          </button>
        </div>

        <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((plan) => {
            const isFeatured = plan.tier === "plus";
            const isCurrentPlan = currentPlan === plan.name;

            return (
              <div
                key={plan.tier}
                className={`relative flex min-h-75 flex-col border-3 p-6 text-left shadow-primary transition-transform duration-150 hover:-translate-y-1 ${isFeatured
                  ? "border-primary bg-tertiary text-primary"
                  : "border-primary bg-secondary text-primary"
                  }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 border-2 border-primary bg-primary-inverted px-3 py-1 font-Oswald text-xs font-bold tracking-wide text-[var(--bg-primary)]">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center justify-between">
                  <h3 className="font-Archivo-Black text-2xl uppercase">{plan.name}</h3>
                  <span
                    className={`border border-primary px-2 py-1 font-Oswald text-xs font-bold tracking-wide capitalize ${isFeatured ? "bg-secondary text-secondary" : "bg-tertiary text-secondary"
                      }`}
                  >
                    {plan.isFree ? "free" : billingPeriod}
                  </span>
                </div>

                <div className="mt-7 border-y-2 border-primary py-5">
                  <span className="font-Archivo-Black text-4xl tracking-tighter sm:text-5xl">
                    ₹{formatPrice(isYearly ? plan.yearlyAmount : plan.monthlyAmount)}
                  </span>
                  <p className="mt-1 font-Oswald text-sm font-bold tracking-wide text-secondary">
                    {plan.isFree ? "Free forever" : `per ${isYearly ? "year" : "month"}`}
                  </p>
                  {isYearly && !plan.isFree && (
                    <p className="mt-1 font-Bitcount-Grid-Double text-xs font-bold text-secondary">≈ ₹{monthlyEquivalent(plan.yearlyAmount)}/month</p>
                  )}
                </div>

                <ul className="mt-5 space-y-2 font-Oswald text-sm font-bold tracking-wide text-secondary">
                  {plan.limits.map((limit) => (
                    <li key={limit} className="flex items-center gap-2">
                      <span aria-hidden="true" className="text-primary">✓</span>
                      {limit}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <button
                    disabled={isCurrentPlan || plan.isFree || isPaymentProcessing}
                    onClick={async () => {
                      if (authType !== "auth") {
                        toast.error("You need to be logged in to subscribe to a plan.");
                        return;
                      }

                      if (plan.isFree) return;

                      setIsPaymentProcessing(true);

                      try {
                        await createSuscribtion(isYearly ? plan.yearlyId : plan.monthlyId, {
                          name: [firstName, lastName].filter(Boolean).join(" "),
                          email,
                        });
                      } finally {
                        setIsPaymentProcessing(false);
                      }
                    }}
                    className={`init-button w-full border-2 border-primary px-4 py-3 font-Archivo-Black text-sm tracking-wide uppercase shadow-primary transition-[transform,box-shadow] duration-150 hover:translate-x-0.5 hover:translate-y-0.5  ${isFeatured
                      ? "bg-primary-inverted text-[var(--bg-primary)] hover-bg-secondary hover-text-primary"
                      : "bg-tertiary text-primary hover-bg-primary"
                      }`}
                  >
                    {isCurrentPlan ? "Current Plan" : plan.isFree ? "Free Plan" : "Get Started"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <p className="mx-auto mt-4 w-full max-w-5xl text-center font-Oswald text-xs font-bold tracking-wide text-secondary">
        Guest users: 5 AI requests and 2,000 tokens
      </p>
    </section>
  );
}
