"use client";

import { motion } from "motion/react";
import FadeUp from "./FadeUp";

const testimonials = [
  {
    quote: "Haha at first it sounded like it was too good to be true but little did I know I was in for such a surprise. It is that good. I'm genuinely impressed.",
    name: "Rajesh Kumar",
    role: "Business Owner",
    location: "Bihar",
    initials: "RK",
    tag: "Business",
    featured: false,
    hue: 240,
  },
  {
    quote: "Its like you got a very professional account at a fraction of the cost. I have never had a pleasant moment when it comes to Invoicing. Looks like I am sorted for good. Cheers to the InvoiceBhai team for this!",
    name: "Priya Mehta",
    role: "Freelancer",
    location: "Indore",
    initials: "PM",
    tag: "Freelancer",
    featured: true,
    hue: 255,
  },
  {
    quote: "Been using Zoho, Though they have almost everything, They still don't have anything as good as this. Invoicing on WhatsApp, What else could you give a business owner for ease.",
    name: "Amit Sharma",
    role: "Business Owner",
    location: "Lucknow",
    initials: "AS",
    tag: "Business",
    featured: false,
    hue: 265,
  },
];

export default function Testimonials() {
  return (
    <section
      className="py-20 sm:py-28 relative overflow-hidden"
      style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      {/* Subtle section bg tint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(94,106,210,0.05) 0%, transparent 70%)" }}
      />

      <div className="relative max-w-[1200px] mx-auto px-6">
        <FadeUp className="text-center max-w-lg mx-auto mb-14">
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-3">Testimonials</p>
          <h2 className="text-[32px] sm:text-[40px] font-semibold text-ink tracking-[-0.022em] leading-[1.08] mb-3">
            What our users say
          </h2>
          <p className="text-[15px] text-ink-muted tracking-[-0.011em]">
            Trusted by businesses across India
          </p>
        </FadeUp>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4 items-stretch">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
              whileHover={{ y: -5, transition: { type: "spring", stiffness: 300, damping: 25 } }}
              className="relative rounded-2xl flex flex-col overflow-hidden cursor-default"
              style={
                t.featured
                  ? {
                      background: "linear-gradient(165deg, #1c1d35 0%, #0d0e1c 100%)",
                      border: "1px solid rgba(94,106,210,0.32)",
                      boxShadow: "0 0 0 1px rgba(94,106,210,0.08), 0 24px 64px -16px rgba(94,106,210,0.28)",
                    }
                  : {
                      background: "#0f1011",
                      border: "1px solid rgba(255,255,255,0.07)",
                    }
              }
            >
              {t.featured && (
                <div className="h-[2px] w-full" style={{ background: "linear-gradient(90deg, transparent 0%, rgba(113,112,255,0.7) 50%, transparent 100%)" }} />
              )}

              <div className="p-7 flex flex-col gap-5 flex-1">
                {/* Stars */}
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <motion.svg
                      key={si}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 500, damping: 18, delay: i * 0.1 + si * 0.06 }}
                      className="w-3.5 h-3.5"
                      viewBox="0 0 12 12"
                      fill="#f59e0b"
                      aria-hidden="true"
                    >
                      <path d="M6 0l1.5 4.5H12L8.25 7.5l1.5 4.5L6 9 2.25 12l1.5-4.5L0 4.5h4.5z" />
                    </motion.svg>
                  ))}
                </div>

                {/* Large decorative quote */}
                <div
                  className="text-[64px] leading-none font-serif select-none -mb-5"
                  style={{ color: t.featured ? "rgba(113,112,255,0.18)" : "rgba(255,255,255,0.05)" }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                {/* Quote */}
                <blockquote
                  className="text-[14px] leading-[1.75] tracking-[-0.011em] flex-1"
                  style={{ color: t.featured ? "rgba(208,214,224,0.8)" : "#8a8f98" }}
                >
                  {t.quote}
                </blockquote>

                {/* Tag */}
                <div
                  className="self-start text-[10px] font-semibold px-2.5 py-1 rounded-full"
                  style={
                    t.featured
                      ? { background: "rgba(94,106,210,0.14)", color: "#828fff", border: "1px solid rgba(94,106,210,0.22)" }
                      : { background: "rgba(255,255,255,0.05)", color: "#62666d", border: "1px solid rgba(255,255,255,0.08)" }
                  }
                >
                  {t.tag}
                </div>

                {/* Author */}
                <figcaption
                  className="flex items-center gap-3 pt-4"
                  style={{ borderTop: `1px solid ${t.featured ? "rgba(94,106,210,0.15)" : "rgba(255,255,255,0.06)"}` }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-[11px] font-bold text-white"
                    style={{ background: `linear-gradient(135deg, hsl(${t.hue}, 65%, 55%) 0%, hsl(${t.hue + 20}, 70%, 65%) 100%)` }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-ink tracking-[-0.012em]">{t.name}</p>
                    <p className="text-[11px] text-ink-faint tracking-[-0.011em]">{t.role} · {t.location}</p>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-12 rounded-2xl p-6 grid grid-cols-3 gap-6"
          style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          {[
            { value: "75,000+", label: "businesses trust InvoiceBhai" },
            { value: "4.9 / 5", label: "average rating" },
            { value: "₹500 Cr+", label: "invoiced this year" },
          ].map((s, i) => (
            <motion.div
              key={s.value}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
              className="flex flex-col items-center gap-1 text-center"
            >
              <span className="text-[22px] sm:text-[26px] font-semibold text-ink tracking-[-0.025em]">{s.value}</span>
              <span className="text-[12px] text-ink-faint tracking-[-0.011em]">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
