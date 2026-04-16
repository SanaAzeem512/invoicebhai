"use client";

import { motion } from "motion/react";
import WhatsAppMockup from "./WhatsAppMockup";

const EASE = [0.19, 1, 0.22, 1] as const;

const stats = [
  { value: "75,000+", label: "Businesses" },
  { value: "< 60 sec", label: "Per invoice" },
  { value: "99.8%", label: "AI accuracy" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-void pt-32 pb-24 sm:pt-44 sm:pb-32">
      {/* Large radial glow */}
      <div
        className="absolute -top-60 left-1/2 -translate-x-1/2 w-[1100px] h-[800px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 0%, rgba(37,211,102,0.1) 0%, rgba(94,106,210,0.14) 40%, transparent 70%)",
        }}
      />
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, var(--color-page-bg))" }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_480px] gap-12 lg:gap-20 items-center">

          {/* Left */}
          <div>
            {/* Live badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
              className="inline-flex items-center gap-2 text-[12px] font-medium text-ink-muted border border-white/[0.07] rounded-full px-3.5 py-1 mb-7"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#25d366" }} />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: "#25d366" }} />
              </span>
              We are live · Start invoicing today
            </motion.div>

            {/* Headline */}
            <h1 className="text-[52px] sm:text-[64px] lg:text-[76px] font-semibold leading-[1.02] tracking-[-0.025em] mb-6">
              <motion.span
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
                className="block text-ink"
              >
                GST invoices
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
                className="block text-ink"
              >
                via WhatsApp ·
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, delay: 0.22, ease: EASE }}
                className="block text-gradient-animate"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #25d366 0%, #5e6ad2 35%, #a78bfa 65%, #25d366 100%)",
                }}
              >
                In your language.
              </motion.span>
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="text-[17px] text-ink-muted leading-[1.65] tracking-[-0.012em] mb-9 max-w-[420px]"
            >
              If you know how to chat, you know how to invoice. Our AI creates
              a GST-ready invoice in under 60 seconds — no app, no dashboard,
              just WhatsApp.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EASE }}
              className="flex flex-col sm:flex-row gap-3 mb-12"
            >
              <motion.a
                href="https://wa.me/918080808080"
                whileHover={{ scale: 1.02, filter: "brightness(1.1)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="inline-flex items-center justify-center gap-2.5 text-[14px] font-semibold text-white h-11 px-6 rounded-lg"
                style={{
                  background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
                  boxShadow: "0 0 0 1px rgba(37,211,102,0.35), 0 8px 28px -4px rgba(37,211,102,0.4)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Open WhatsApp
              </motion.a>
              <motion.a
                href="#how-it-works"
                whileHover={{ filter: "brightness(1.2)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="inline-flex items-center justify-center gap-2 text-[14px] font-medium text-ink-muted h-11 px-6 rounded-lg border border-white/[0.08] hover:text-ink-secondary transition-colors duration-150"
                style={{ background: "rgba(255,255,255,0.03)" }}
              >
                See how it works
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7h10M7 2l5 5-5 5" />
                </svg>
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="flex items-center gap-0 pt-5"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.62 + i * 0.08, duration: 0.5, ease: EASE }}
                  className="flex-1 text-center first:text-left last:text-right"
                >
                  <p className="text-[22px] font-semibold text-ink tracking-[-0.025em] leading-tight">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-ink-faint mt-0.5 tracking-[0.05em] uppercase font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: WhatsApp mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="relative"
          >
            <WhatsAppMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
