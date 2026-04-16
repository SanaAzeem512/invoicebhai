"use client";

import { motion } from "motion/react";
import FadeUp from "./FadeUp";

export default function CTABanner() {
  return (
    <section className="py-24 sm:py-32 bg-void overflow-hidden relative">
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(37,211,102,0.1) 0%, rgba(94,106,210,0.08) 40%, transparent 70%)",
          }}
        />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6 text-center">
        <FadeUp>
          <p className="text-[11px] uppercase tracking-[0.16em] text-ink-faint font-medium mb-5">
            Get started today
          </p>
          <h2 className="text-[32px] sm:text-[44px] lg:text-[52px] font-semibold tracking-[-0.022em] mb-5 leading-[1.06]">
            <span className="text-ink">Ready to invoice </span>
            <span
              className="text-gradient-animate"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #25d366 0%, #5e6ad2 30%, #a78bfa 60%, #25d366 100%)",
              }}
            >
              via WhatsApp?
            </span>
          </h2>
          <p className="text-ink-muted text-[16px] max-w-md mx-auto mb-11 leading-[1.6] tracking-[-0.011em]">
            Join 75,000+ Indian businesses already using InvoiceBhai. Just
            open WhatsApp — no app download, no sign-up required.
          </p>
        </FadeUp>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col sm:flex-row gap-2.5 justify-center mb-12"
        >
          <motion.a
            href="https://wa.me/918080808080"
            whileHover={{ filter: "brightness(1.12)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 text-[14px] font-medium text-white h-10 px-6 rounded transition-all duration-150"
            style={{
              background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
              boxShadow: "0 0 0 1px rgba(37,211,102,0.4), 0 6px 24px -6px rgba(37,211,102,0.4)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Open WhatsApp — it&apos;s free
          </motion.a>
          <motion.a
            href="/login"
            whileHover={{ filter: "brightness(1.25)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center text-[14px] font-medium text-ink-muted h-10 px-5 rounded border border-white/[0.07] hover:text-ink-secondary transition-all duration-150"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            Sign in to dashboard
          </motion.a>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
          {[
            "Free forever plan",
            "No credit card required",
            "Works on any phone",
            "7-day Pro trial",
          ].map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.07, duration: 0.4 }}
              className="text-[12px] text-ink-faint font-medium tracking-[-0.011em]"
            >
              ✓ {item}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
