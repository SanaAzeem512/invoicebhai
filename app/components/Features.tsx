"use client";

import { motion } from "motion/react";
import FadeUp from "./FadeUp";

/* ── Mini product UI payloads ── */

function WhatsAppChatUI() {
  return (
    <div className="w-full rounded-md overflow-hidden" style={{ background: "#0d0e0f", border: "1px solid rgba(255,255,255,0.07)" }}>
      <div className="flex items-center gap-2 px-3 py-2" style={{ background: "#141516", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <span className="w-2 h-2 rounded-full" style={{ background: "#25d366" }} />
        <span className="text-[10px] font-medium text-ink-faint">InvoiceBhai AI · online</span>
      </div>
      {/* User message */}
      <div className="flex justify-end px-3 pt-3 pb-1.5">
        <div className="max-w-[80%] px-2.5 py-1.5 rounded-lg rounded-tr-sm text-[10px] text-ink leading-[1.5]" style={{ background: "rgba(94,106,210,0.2)", border: "1px solid rgba(94,106,210,0.18)" }}>
          Invoice Rahul ₹15,000 website design 18% GST
          <div className="text-right text-[9px] text-ink-faint mt-0.5">✓✓</div>
        </div>
      </div>
      {/* Bot response */}
      <div className="flex px-3 pb-3">
        <div className="max-w-[80%] px-2.5 py-1.5 rounded-lg rounded-tl-sm text-[10px] text-ink-muted leading-[1.5]" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}>
          ✅ INV-2024-047 ready · ₹17,700 (incl. IGST) · <span style={{ color: "#25d366" }}>Payment link →</span>
        </div>
      </div>
    </div>
  );
}

function AIAccuracyUI() {
  return (
    <div className="w-full flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2.5" />
          <motion.circle
            cx="18" cy="18" r="15.9"
            fill="none"
            stroke="url(#ai-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="100"
            initial={{ strokeDashoffset: 100 }}
            whileInView={{ strokeDashoffset: 0.2 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
          />
          <defs>
            <linearGradient id="ai-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5e6ad2" />
              <stop offset="100%" stopColor="#7170ff" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[18px] font-semibold text-ink tracking-[-0.02em]">99.8%</span>
          <span className="text-[9px] text-ink-faint">accuracy</span>
        </div>
      </div>
      <p className="text-[11px] text-ink-faint text-center">Intent recognition across all languages</p>
    </div>
  );
}

function GSTUI() {
  return (
    <div className="w-full flex flex-wrap gap-1.5">
      {["CGST", "SGST", "IGST", "HSN", "SAC", "GSTIN"].map((tag) => (
        <div
          key={tag}
          className="px-2.5 py-1 rounded text-[10px] font-mono font-semibold"
          style={{ background: "rgba(94,106,210,0.1)", color: "#828fff", border: "1px solid rgba(94,106,210,0.18)" }}
        >
          {tag}
        </div>
      ))}
      <div className="px-2.5 py-1 rounded text-[10px] font-medium text-ink-faint" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
        Auto-calculated
      </div>
    </div>
  );
}

function MultilingualUI() {
  const langs = [
    { name: "English", code: "EN" },
    { name: "हिन्दी", code: "HI" },
    { name: "தமிழ்", code: "TA" },
    { name: "తెలుగు", code: "TE" },
    { name: "मराठी", code: "MR" },
    { name: "ગુજરાતી", code: "GU" },
  ];
  return (
    <div className="w-full flex flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <div className="flex-1 px-3 py-2 rounded-md text-[11px] text-ink-muted" style={{ background: "rgba(94,106,210,0.08)", border: "1px solid rgba(94,106,210,0.15)" }}>
          <span style={{ color: "#828fff" }}>⚡</span> Invoice ready in <span className="text-ink font-semibold">under 60 seconds</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {langs.map((l, i) => (
          <motion.div
            key={l.code}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.06, duration: 0.3 }}
            className="flex items-center gap-1.5 px-2 py-1.5 rounded"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <span className="text-[9px] font-bold px-1 py-0.5 rounded" style={{ background: "rgba(94,106,210,0.15)", color: "#7170ff" }}>{l.code}</span>
            <span className="text-[9px] text-ink-faint truncate">{l.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function VoiceImageUI() {
  return (
    <div className="w-full flex flex-col gap-2">
      {[
        { icon: "🎙️", label: "Voice note", desc: "Speak your invoice details" },
        { icon: "📷", label: "Photo / Image", desc: "Upload a photo of your bill" },
        { icon: "⌨️", label: "Text message", desc: "Type in any language" },
      ].map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-3 px-3 py-2.5 rounded-md"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          <span className="text-[16px]">{item.icon}</span>
          <div>
            <p className="text-[11px] font-medium text-ink">{item.label}</p>
            <p className="text-[10px] text-ink-faint">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function SecurityUI() {
  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 280, damping: 22, delay: 0.2 }}
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{ background: "rgba(39,166,68,0.1)", border: "1px solid rgba(39,166,68,0.2)" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#27a644" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      </motion.div>
      <div className="text-center">
        <p className="text-[13px] font-semibold text-ink mb-0.5">SOC-2 Level Security</p>
        <p className="text-[11px] text-ink-faint">End-to-end encrypted · DPDP compliant</p>
      </div>
      <div className="flex gap-1.5 flex-wrap justify-center">
        {["256-bit SSL", "DPDP 2023", "ISO Ready"].map((tag) => (
          <span key={tag} className="text-[9px] font-medium px-2 py-1 rounded" style={{ background: "rgba(39,166,68,0.08)", color: "#27a644", border: "1px solid rgba(39,166,68,0.15)" }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Feature card data ── */
const features = [
  {
    title: "WhatsApp-First Invoicing",
    description: "Just chat, we handle the rest. Create invoices directly on WhatsApp — no dashboards, no learning curve, no app to download.",
    visual: <WhatsAppChatUI />,
    large: true,
  },
  {
    title: "AI That Actually Understands You",
    description: "Trained on real billing conversations with 99.8% intent accuracy. Say it your way, in any language — we get exactly what you mean.",
    visual: <AIAccuracyUI />,
    large: false,
  },
  {
    title: "GST-Ready & India-Compliant",
    description: "Supports GST, HSN/SAC, CGST, SGST & IGST formats. Every invoice is file-ready from day one.",
    visual: <GSTUI />,
    large: false,
  },
  {
    title: "Lightning-Fast · Works Multilingual",
    description: "From message to GST-ready invoice in under 60 seconds. Works in Hindi, Tamil, Telugu, Marathi, Gujarati, and more.",
    visual: <MultilingualUI />,
    large: true,
  },
  {
    title: "Voice Note & Image Input",
    description: "Speak, type, or upload a photo — we'll handle the rest. Perfect for on-the-go business owners.",
    visual: <VoiceImageUI />,
    large: false,
  },
  {
    title: "Enterprise-Grade Security",
    description: "SOC-2 level security keeps your data safe and private. Built with compliance and trust at the core.",
    visual: <SecurityUI />,
    large: false,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeUp className="max-w-xl mb-14">
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-3">
            Features
          </p>
          <h2 className="text-[32px] sm:text-[38px] font-semibold text-ink tracking-[-0.022em] mb-4 leading-[1.1]">
            Enterprise-grade features
          </h2>
          <p className="text-[15px] text-ink-muted leading-[1.6] tracking-[-0.011em]">
            Everything you need to scale your business. From startups to enterprises, we&apos;ve got you covered.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-fr">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: i * 0.07,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              whileHover={{
                y: -3,
                boxShadow: "0 0 0 1px rgba(94,106,210,0.35), 0 20px 48px -8px rgba(94,106,210,0.15)",
                transition: { type: "spring", stiffness: 300, damping: 28 },
              }}
              className={`rounded-lg p-5 flex flex-col gap-5 cursor-default ${
                f.large ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
              style={{
                background: "#0f1011",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Visual payload */}
              <div className="pt-1">{f.visual}</div>

              {/* Text */}
              <div className="mt-auto">
                <h3 className="text-[14px] font-semibold text-ink mb-1.5 tracking-[-0.012em]">
                  {f.title}
                </h3>
                <p className="text-[13px] text-ink-muted leading-[1.6] tracking-[-0.011em]">
                  {f.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
