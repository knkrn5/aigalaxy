import React, { useState } from 'react'

const plans = [
  {
    id: "starter_monthly",
    tier: "starter",
    name: "Starter",
    period: "monthly",
    interval: 1,
    amount: 19900,
    currency: "INR",
    description: "",
    features: []
  },
  {
    id: "starter_yearly",
    tier: "starter",
    name: "Starter",
    period: "yearly",
    interval: 1,
    amount: 214920,
    currency: "INR",
    description: "",
    features: []
  },
  {
    id: "pro_monthly",
    tier: "pro",
    name: "Pro",
    period: "monthly",
    interval: 1,
    amount: 49900,
    currency: "INR",
    description: "",
    features: []
  },
  {
    id: "pro_yearly",
    tier: "pro",
    name: "Pro",
    period: "yearly",
    interval: 1,
    amount: 538920,
    currency: "INR",
    description: "",
    features: []
  }
]

const YEARLY_DISCOUNT_PERCENT = 10

export default function Plans() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')

  const filteredPlans = plans.filter(p => p.period === billingPeriod)

  const formatPrice = (amountPaise: number) => {
    return (amountPaise / 100).toLocaleString('en-IN')
  }

  const monthlyEquivalent = (amountPaise: number) => {
    return (amountPaise / 100 / 12).toLocaleString('en-IN', { maximumFractionDigits: 2 })
  }

  return (
    <section className="min-h-screen py-16 px-4 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Choose Your Plan
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400">
          Pick a plan that fits your needs. Cancel anytime.
        </p>

        <div className="mt-8 inline-flex items-center rounded-full bg-gray-200 dark:bg-gray-800 p-1">
          <button
            onClick={() => setBillingPeriod('monthly')}
            className={`cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
              billingPeriod === 'monthly'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingPeriod('yearly')}
            className={`cursor-pointer rounded-full px-6 py-2 text-sm font-medium transition-all duration-300 ${
              billingPeriod === 'yearly'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            Yearly
            <span className="ml-1.5 text-xs font-bold text-green-600 dark:text-green-400">
              -{YEARLY_DISCOUNT_PERCENT}%
            </span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 max-w-3xl mx-auto">
          {filteredPlans.map((plan) => {
            const isPro = plan.tier === 'pro'

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl p-8 text-left transition-all duration-300 hover:-translate-y-1 ${
                  isPro
                    ? 'bg-gray-900 dark:bg-gray-800 text-white shadow-2xl ring-2 ring-blue-500'
                    : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg ring-1 ring-gray-200 dark:ring-gray-700'
                }`}
              >
                {isPro && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}

                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">
                    {plan.name}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      isPro
                        ? 'bg-blue-600/20 text-blue-300'
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {billingPeriod}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight">
                      ₹{formatPrice(plan.amount)}
                    </span>
                  </div>
                  <p className={`mt-1 text-sm ${isPro ? 'text-gray-400' : 'text-gray-500 dark:text-gray-400'}`}>
                    per {plan.period === 'yearly' ? 'year' : 'month'}
                  </p>
                  {plan.period === 'yearly' && (
                    <p className={`mt-1 text-xs ${isPro ? 'text-gray-500' : 'text-gray-400 dark:text-gray-500'}`}>
                      ≈ ₹{monthlyEquivalent(plan.amount)}/month
                    </p>
                  )}
                </div>

                {plan.features.length > 0 && (
                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className={isPro ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-8">
                  <button
                    className={`w-full cursor-pointer rounded-xl py-3 px-4 text-sm font-bold transition-all duration-300 ${
                      isPro
                        ? 'bg-blue-600 hover:bg-blue-500 text-white'
                        : 'bg-gray-900 dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-gray-900'
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
