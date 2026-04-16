"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import FadeUp from "./FadeUp";

type Period = "monthly" | "quarterly" | "yearly";

const plans = [
  {
    name: "Free",
    tag: "Test / Single Invoice",
    prices: { monthly: "₹0", quarterly: "₹0", yearly: "₹0" },
    periods: { monthly: "forever", quarterly: "forever", yearly: "forever" },
    savings: { monthly: null as string | null, quarterly: null as string | null, yearly: null as string | null },
    cap: "5 invoices / mo",
    features: ["WhatsApp invoicing", "GST support", "PDF download", "Unlimited customers", "Custom invoice theme", "Image & audio input"],
    cta: "Get started", href: "/login", highlight: false, badge: null as string | null,
  },
  {
    name: "Plus",
    tag: "Small Freelancers & Solo",
    prices: { monthly: "₹149", quarterly: "₹399", yearly: "₹1,188" },
    periods: { monthly: "/mo", quarterly: "/qtr", yearly: "/yr" },
    savings: { monthly: null as string | null, quarterly: "Save ₹48" as string | null, yearly: "2 months free" as string | null },
    cap: "50 invoices / mo",
    features: ["Everything in Free", "50 invoices / month", "Multi-user (2 users)", "One-tap forwarding", "Smart memory", "Multi-currency*", "Quotations*"],
    cta: "Go Plus", href: "/login?plan=plus", highlight: false, badge: "Most Popular" as string | null,
  },
  {
    name: "Pro",
    tag: "Freelancers, Businesses",
    prices: { monthly: "₹299", quarterly: "₹799", yearly: "₹2,388" },
    periods: { monthly: "/mo", quarterly: "/qtr", yearly: "/yr" },
    savings: { monthly: null as string | null, quarterly: "Save ₹98" as string | null, yearly: "2 months free" as string | null },
    cap: "150 invoices / mo",
    features: ["Everything in Plus", "150 invoices / month", "Multi-user (5 users)", "GST reports (GSTR-1, 3B)*", "E-Invoice / IRN*", "Eway Bill*", "Priority support"],
    cta: "Go Pro", href: "/login?plan=pro", highlight: true, badge: null as string | null,
  },
  {
    name: "Business",
    tag: "Growing Teams & Agencies",
    prices: { monthly: "₹599", quarterly: "₹1,599", yearly: "₹4,788" },
    periods: { monthly: "/mo", quarterly: "/qtr", yearly: "/yr" },
    savings: { monthly: null as string | null, quarterly: "Save ₹198" as string | null, yearly: "2 months free" as string | null },
    cap: "500 invoices / mo",
    features: ["Everything in Pro", "500 invoices / month", "Multi-user (10 users)", "Multi-company (3)*", "Priority processing", "Account manager", "Feature requests"],
    cta: "Go Business", href: "/login?plan=business", highlight: false, badge: null as string | null,
  },
];

const PERIODS: Period[] = ["monthly", "quarterly", "yearly"];
const PERIOD_LABELS: Record<Period, string> = { monthly: "Monthly", quarterly: "Quarterly", yearly: "Yearly" };

export default function Pricing() {
  const [period, setPeriod] = useState<Period>("monthly");

  return (
    <section id="pricing" className="py-20 sm:py-28" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Header */}
        <FadeUp className="text-center max-w-lg mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.08em] px-4 py-1.5 rounded-full mb-5"
            style={{ background: "rgba(37,211,102,0.1)", color: "#25d366", border: "1px solid rgba(37,211,102,0.2)" }}
          >
            ✦ 7 DAYS FREE TRIAL ✦
          </motion.div>
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-3">Pricing</p>
          <h2 className="text-[32px] sm:text-[40px] font-semibold text-ink tracking-[-0.022em] mb-4 leading-[1.08]">
            Simple &amp; affordable pricing
          </h2>
          <p className="text-[15px] text-ink-muted leading-[1.6] tracking-[-0.011em]">
            Start free. Upgrade when you&apos;re ready. All paid plans 50% off — launch discount.
          </p>
        </FadeUp>

        {/* Period toggle */}
        <div className="flex justify-center mb-10">
          <div
            className="flex items-center p-1 rounded-xl gap-1"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
          >
            {PERIODS.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className="relative text-[13px] font-medium px-5 py-2 rounded-lg transition-colors duration-150 flex items-center gap-2"
                style={{ color: period === p ? "#f7f8f8" : "#62666d" }}
              >
                {period === p && (
                  <motion.span
                    layoutId="period-bg"
                    className="absolute inset-0 rounded-lg"
                    style={{ background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.1)" }}
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
                <span className="relative">{PERIOD_LABELS[p]}</span>
                {p === "yearly" && (
                  <span className="relative text-[10px] font-semibold px-1.5 py-0.5 rounded-md" style={{ background: "rgba(37,211,102,0.15)", color: "#25d366" }}>
                    −17%
                  </span>
                )}
                {p === "quarterly" && (
                  <span className="relative text-[10px] font-semibold px-1.5 py-0.5 rounded-md" style={{ background: "rgba(94,106,210,0.15)", color: "#828fff" }}>
                    −10%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Cards — Pro gets featured treatment in the middle */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
              whileHover={{ y: -5 }}
              className="relative rounded-xl flex flex-col overflow-hidden"
              style={
                plan.highlight
                  ? {
                      background: "linear-gradient(170deg, #1c1d35 0%, #0d0e1c 100%)",
                      border: "1px solid rgba(94,106,210,0.4)",
                      boxShadow: "0 0 0 1px rgba(94,106,210,0.12), 0 32px 80px -16px rgba(94,106,210,0.4)",
                      marginTop: "-12px",
                      marginBottom: "-12px",
                    }
                  : { background: "#0f1011", border: "1px solid rgba(255,255,255,0.07)" }
              }
            >
              {/* Pro top glow line */}
              {plan.highlight && (
                <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(113,112,255,0.8) 50%, transparent 100%)" }} />
              )}

              <div className="p-5 flex flex-col flex-1">
                {/* Badge */}
                {plan.badge && (
                  <span className="self-start text-[10px] font-bold px-2.5 py-1 rounded-full mb-3" style={{ background: "rgba(94,106,210,0.12)", color: "#828fff", border: "1px solid rgba(94,106,210,0.2)" }}>
                    {plan.badge}
                  </span>
                )}

                {/* Name */}
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] mb-0.5" style={{ color: plan.highlight ? "rgba(113,112,255,0.7)" : "#62666d" }}>
                  {plan.name}
                </p>
                <p className="text-[11px] text-ink-faint mb-3 tracking-[-0.011em]">{plan.tag}</p>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-1">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={plan.prices[period]}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="text-[30px] font-semibold text-ink tracking-[-0.028em]"
                    >
                      {plan.prices[period]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-[12px]" style={{ color: plan.highlight ? "rgba(255,255,255,0.3)" : "#62666d" }}>
                    {plan.periods[period]}
                  </span>
                </div>

                <div className="h-4 mb-2">
                  <AnimatePresence>
                    {plan.savings[period] && (
                      <motion.span
                        key={String(plan.savings[period])}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="text-[11px] font-medium"
                        style={{ color: "#27a644" }}
                      >
                        {plan.savings[period]}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                {/* Cap pill */}
                <div
                  className="text-[11px] font-medium px-3 py-1.5 rounded-lg mb-4 text-center"
                  style={
                    plan.highlight
                      ? { background: "rgba(94,106,210,0.15)", color: "#828fff", border: "1px solid rgba(94,106,210,0.22)" }
                      : { background: "rgba(255,255,255,0.04)", color: "#62666d", border: "1px solid rgba(255,255,255,0.07)" }
                  }
                >
                  {plan.cap}
                </div>

                <div className="h-px mb-4" style={{ background: plan.highlight ? "rgba(94,106,210,0.2)" : "rgba(255,255,255,0.05)" }} />

                {/* Features */}
                <ul className="space-y-2.5 flex-1 mb-5">
                  {plan.features.map((feat, fi) => (
                    <motion.li
                      key={feat}
                      initial={{ opacity: 0, x: -4 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + i * 0.06 + fi * 0.025, duration: 0.25 }}
                      className="flex items-start gap-2 text-[12px]"
                    >
                      <div className="w-3.5 h-3.5 mt-0.5 shrink-0 rounded flex items-center justify-center" style={{ background: plan.highlight ? "rgba(94,106,210,0.18)" : "rgba(255,255,255,0.06)" }}>
                        <svg width="7" height="7" viewBox="0 0 8 8" fill="none" stroke={plan.highlight ? "#7170ff" : "#5e6ad2"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1.5 4l1.5 1.5L6.5 2" />
                        </svg>
                      </div>
                      <span className="tracking-[-0.011em]" style={{ color: plan.highlight ? "rgba(208,214,224,0.7)" : "#8a8f98" }}>{feat}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.div whileHover={{ filter: "brightness(1.1)" }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href={plan.href}
                    className="text-[13px] font-semibold h-10 rounded-lg flex items-center justify-center gap-1.5 transition-all duration-150"
                    style={
                      plan.highlight
                        ? { background: "linear-gradient(135deg, #5e6ad2 0%, #7170ff 100%)", color: "#fff", boxShadow: "0 0 0 1px rgba(94,106,210,0.5), 0 4px 14px -4px rgba(94,106,210,0.5)" }
                        : { background: "rgba(255,255,255,0.06)", color: "#d0d6e0", border: "1px solid rgba(255,255,255,0.09)" }
                    }
                  >
                    {plan.cta}
                    {plan.highlight && (
                      <svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 7h10M7 2l5 5-5 5" />
                      </svg>
                    )}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <FadeUp delay={0.3}>
          <p className="text-center text-[12px] text-ink-faint mt-10 tracking-[-0.011em]">
            * Features under active development &nbsp;·&nbsp; +18% GST on paid plans (claimable as ITC) &nbsp;·&nbsp; Cancel anytime
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
