"use client";

import { motion } from "motion/react";

const brands = [
  "Meesho", "Zerodha", "Urban Company", "ClearTax", "Zoho",
  "Freshworks", "BrowserStack", "Razorpay", "PhonePe", "ShareChat",
];

export default function SocialProof() {
  return (
    <section className="py-14 overflow-hidden" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-[1200px] mx-auto px-6 mb-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-[11px] uppercase tracking-[0.16em] text-ink-faint font-medium"
        >
          Trusted by 75,000+ Indian businesses
        </motion.p>
      </div>

      {/* Marquee — Linear uses a similar logo scroll on their site */}
      <div className="relative">
        {/* Fade masks — match the page bg (#08090a) */}
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(90deg, var(--color-page-bg) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(270deg, var(--color-page-bg) 0%, transparent 100%)",
          }}
        />

        <motion.div
          animate={{ x: [0, "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="flex gap-12 whitespace-nowrap w-max"
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={i}
              className="text-[13px] font-medium text-ink-faint/50 select-none cursor-default hover:text-ink-muted transition-colors duration-300 tracking-[-0.011em]"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
