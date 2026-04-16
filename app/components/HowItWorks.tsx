"use client";

import { motion } from "motion/react";
import FadeUp from "./FadeUp";

const steps = [
  {
    num: "01",
    title: "Open WhatsApp and chat",
    description:
      "Send a message with your client name, service, amount, and GST details. Just like you'd tell a colleague — in Hindi, English, or any language.",
    detail: "No forms, no dashboards, no learning curve.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    stat: "Just chat",
    statLabel: "no app needed",
    iconColor: "#25d366",
    iconBg: "rgba(37,211,102,0.1)",
    iconBorder: "rgba(37,211,102,0.2)",
  },
  {
    num: "02",
    title: "AI creates your invoice",
    description:
      "In under 60 seconds, our AI generates a GST-compliant invoice with CGST, SGST or IGST automatically calculated. Supports HSN/SAC codes.",
    detail: "99.8% intent accuracy — it understands exactly what you mean.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 110 2h-1v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1H2a1 1 0 110-2h1a7 7 0 017-7h1V5.73A2 2 0 0110 4a2 2 0 012-2z" />
        <path d="M9 14h.01M15 14h.01M9.5 17.5c.83.5 2.17.5 3 0" />
      </svg>
    ),
    stat: "< 60 sec",
    statLabel: "invoice ready",
    iconColor: "#7170ff",
    iconBg: "rgba(94,106,210,0.1)",
    iconBorder: "rgba(94,106,210,0.2)",
  },
  {
    num: "03",
    title: "Share and get paid",
    description:
      "Send the invoice link directly via WhatsApp. Your client pays in one tap via UPI or card — you get notified the moment payment lands.",
    detail: "InvoiceBhai tracks every payment and auto-marks invoices paid.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
        <path d="M6 15h4" />
      </svg>
    ),
    stat: "UPI + Card",
    statLabel: "instant payout",
    iconColor: "#27a644",
    iconBg: "rgba(39,166,68,0.1)",
    iconBorder: "rgba(39,166,68,0.2)",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 overflow-hidden"
      style={{ borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeUp className="max-w-xl mb-16">
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-3">
            How it works
          </p>
          <h2 className="text-[32px] sm:text-[38px] font-semibold text-ink tracking-[-0.022em] mb-4 leading-[1.1]">
            Generate invoices in seconds, right from WhatsApp
          </h2>
          <p className="text-[16px] text-ink-muted leading-[1.6] tracking-[-0.011em]">
            Simply send a message and our AI handles the rest. No apps to
            download, no complicated forms.
          </p>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-3 relative">
          {/* Animated connector line */}
          <div className="hidden md:block absolute top-[52px] left-[calc(16.66%+20px)] right-[calc(16.66%+20px)] h-px pointer-events-none" style={{ zIndex: 0 }}>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
              className="w-full h-full origin-left"
              style={{
                background:
                  "linear-gradient(90deg, rgba(37,211,102,0.3) 0%, rgba(94,106,210,0.3) 50%, rgba(39,166,68,0.3) 100%)",
              }}
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.12,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              whileHover={{
                y: -4,
                boxShadow: `0 0 0 1px ${step.iconBorder}, 0 20px 48px -8px rgba(0,0,0,0.3)`,
                transition: { type: "spring", stiffness: 300, damping: 28 },
              }}
              className="relative rounded-lg p-6 flex flex-col overflow-hidden cursor-default"
              style={{
                background: "#0f1011",
                border: "1px solid rgba(255,255,255,0.06)",
                zIndex: 1,
              }}
            >
              {/* Ghost step number */}
              <span
                className="absolute -right-1 -top-3 text-[80px] font-semibold leading-none select-none pointer-events-none"
                style={{ color: "rgba(94,106,210,0.05)", letterSpacing: "-0.04em" }}
              >
                {step.num}
              </span>

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="w-11 h-11 rounded-lg flex items-center justify-center mb-6 shrink-0"
                style={{
                  background: step.iconBg,
                  border: `1px solid ${step.iconBorder}`,
                  color: step.iconColor,
                }}
              >
                {step.icon}
              </motion.div>

              <h3 className="text-[15px] font-semibold text-ink mb-2 tracking-[-0.012em]">
                {step.title}
              </h3>
              <p className="text-[13px] text-ink-muted leading-[1.65] tracking-[-0.011em] mb-4 flex-1">
                {step.description}
              </p>
              <p className="text-[12px] text-ink-faint tracking-[-0.011em] mb-5">
                {step.detail}
              </p>

              {/* Stat pill */}
              <div
                className="self-start flex items-baseline gap-1.5 px-3 py-1.5 rounded-md"
                style={{
                  background: step.iconBg,
                  border: `1px solid ${step.iconBorder}`,
                }}
              >
                <span className="text-[13px] font-semibold" style={{ color: step.iconColor }}>
                  {step.stat}
                </span>
                <span className="text-[11px] text-ink-faint">{step.statLabel}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
