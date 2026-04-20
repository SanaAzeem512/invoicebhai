"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { gsap } from "gsap";

function onTilt(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const { left, top, width, height } = el.getBoundingClientRect();
  const x = ((e.clientX - left) / width  - 0.5) * 16;
  const y = ((e.clientY - top)  / height - 0.5) * -16;
  gsap.to(el, { rotateY: x, rotateX: y, transformPerspective: 700, ease: "power2.out", duration: 0.35 });
}

function onUntilt(e: React.MouseEvent<HTMLDivElement>) {
  gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, ease: "power3.out", duration: 0.55 });
}

import { WA_URL } from "@/lib/constants";

const PLANS = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    invoices: "5 invoices/month",
    users: "1 user",
    popular: false,
    cta: "Get Started",
    features: [
      { text: "Unlimited Customers / Vendors", included: true },
      { text: "Quotations & Custom Themes", included: true },
      { text: "One-tap Invoice Forwarding", included: true },
      { text: "Smart Memory", included: true },
      { text: "Image & Audio Input", included: false },
      { text: "E-Invoice, IRN & Eway Bill", included: false },
      { text: "Priority Processing", included: false },
      { text: "Priority Support", included: false },
    ],
  },
  {
    name: "Plus",
    monthly: 149,
    yearly: 119,
    originalMonthly: 298,
    invoices: "50 invoices/month",
    users: "Up to 2 users",
    popular: false,
    cta: "Go Plus",
    features: [
      { text: "Unlimited Customers / Vendors", included: true },
      { text: "Quotations & Custom Themes", included: true },
      { text: "One-tap Invoice Forwarding", included: true },
      { text: "Smart Memory", included: true },
      { text: "Image & Audio Input", included: true },
      { text: "E-Invoice, IRN & Eway Bill", included: true },
      { text: "Priority Processing", included: false },
      { text: "Priority Support", included: false },
    ],
  },
  {
    name: "Pro",
    monthly: 299,
    yearly: 239,
    originalMonthly: 598,
    invoices: "150 invoices/month",
    users: "Up to 5 users",
    popular: true,
    cta: "Go Pro",
    features: [
      { text: "Unlimited Customers / Vendors", included: true },
      { text: "Quotations & Custom Themes", included: true },
      { text: "One-tap Invoice Forwarding", included: true },
      { text: "Smart Memory", included: true },
      { text: "Image & Audio Input", included: true },
      { text: "E-Invoice, IRN & Eway Bill", included: true },
      { text: "Priority Processing", included: true },
      { text: "Priority Support", included: true },
    ],
  },
  {
    name: "Business",
    monthly: 599,
    yearly: 479,
    originalMonthly: 1198,
    invoices: "500 invoices/month",
    users: "Up to 10 users",
    popular: false,
    cta: "Go Business",
    features: [
      { text: "Unlimited Customers / Vendors", included: true },
      { text: "Quotations & Custom Themes", included: true },
      { text: "One-tap Invoice Forwarding", included: true },
      { text: "Smart Memory", included: true },
      { text: "Image & Audio Input", included: true },
      { text: "E-Invoice, IRN & Eway Bill", included: true },
      { text: "Priority Processing", included: true },
      { text: "Priority Support", included: true },
    ],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const billingLabel = yearly ? "Average per month, billed yearly" : "Billed monthly";

  return (
    <section id="pricing" className="bg-ink py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <div>
            <p className="text-green text-sm font-semibold tracking-widest uppercase mb-3">
              Pricing
            </p>
            <h2
              className="font-heading font-bold text-white-pure leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
            >
              Simple pricing,
              <br />
              serious value.
            </h2>
            <p className="text-white-pure/55 text-sm mt-4">
              Start with 5 free invoices every month. Upgrade only when your volume grows.
            </p>
          </div>

          {/* Billing toggle */}
          <div className="flex items-center gap-3 self-start">
            <button
              onClick={() => setYearly(false)}
              className={`text-sm font-medium transition-colors ${
                !yearly ? "text-white-pure" : "text-white-pure/40"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly((v) => !v)}
              className="relative w-12 h-6 rounded-full transition-colors duration-200 overflow-hidden"
              style={{ backgroundColor: yearly ? "#25D366" : "#334155" }}
              aria-label="Toggle billing period"
            >
              <span
                className="absolute top-1 left-0 w-4 h-4 rounded-full bg-white-pure shadow transition-transform duration-200"
                style={{ transform: yearly ? "translateX(28px)" : "translateX(4px)" }}
              />
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`text-sm font-medium transition-colors flex items-center gap-1.5 ${
                yearly ? "text-white-pure" : "text-white-pure/40"
              }`}
            >
              Yearly
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-green text-ink">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {PLANS.map((plan) => {
            const price = yearly ? plan.yearly : plan.monthly;
            const original = "originalMonthly" in plan ? plan.originalMonthly : null;

            return (
              <div
                key={plan.name}
                onMouseMove={onTilt}
                onMouseLeave={onUntilt}
                className={`relative flex flex-col rounded-2xl p-6 transition-all duration-200 ${
                  plan.popular
                    ? "bg-white-pure/10 ring-2 ring-green scale-[1.02]"
                    : "bg-white-pure/5 hover:bg-white-pure/8"
                }`}
              >
                {/* Most popular badge */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-green text-ink text-xs font-bold tracking-wide whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                {/* Plan name */}
                <p className="font-heading font-bold text-white-pure text-lg mb-4">
                  {plan.name}
                </p>

                {/* Price */}
                <div className="mb-2">
                  {plan.monthly === 0 ? (
                    <span className="font-heading font-bold text-white-pure text-4xl">
                      Free
                    </span>
                  ) : (
                    <>
                      {original && !yearly && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-white-pure/40 text-sm line-through">
                            ₹{original}/mo
                          </span>
                          <span className="text-green text-xs font-bold">50% OFF</span>
                        </div>
                      )}
                      <div className="flex items-baseline gap-1">
                        <span className="font-heading font-bold text-white-pure text-4xl">
                          ₹{price}
                        </span>
                        <span className="text-white-pure/50 text-sm">/month</span>
                      </div>
                    </>
                  )}
                </div>

                {/* Meta */}
                <p className="text-white-pure/50 text-xs mb-1">{plan.invoices}</p>
                <p className="text-white-pure/50 text-xs mb-1">{plan.users}</p>
                <p className="text-white-pure/35 text-[11px] mb-6">{billingLabel}</p>

                {/* CTA */}
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={`block text-center py-2.5 rounded-[4px] text-sm font-semibold transition-colors duration-200 mb-6 ${
                    plan.popular
                      ? "bg-green text-ink hover:bg-green-deep"
                      : "bg-white-pure/10 text-white-pure hover:bg-white-pure/20"
                  }`}
                >
                  {plan.cta}
                </a>

                {/* Divider */}
                <div className="h-px bg-white-pure/10 mb-5" />

                {/* Feature list */}
                <ul className="space-y-3 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      {feature.included ? (
                        <Check
                          size={14}
                          strokeWidth={2.5}
                          className="text-green shrink-0 mt-0.5"
                        />
                      ) : (
                        <X
                          size={14}
                          strokeWidth={2.5}
                          className="text-white-pure/20 shrink-0 mt-0.5"
                        />
                      )}
                      <span
                        className={`text-xs leading-relaxed ${
                          feature.included ? "text-white-pure/80" : "text-white-pure/30"
                        }`}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Footer notes */}
        <p className="text-center text-white-pure/30 text-xs mt-8">
          7-day free trial on all plans · +18% GST applicable · Claim as Input Tax Credit (ITC)
        </p>
      </div>
    </section>
  );
}
