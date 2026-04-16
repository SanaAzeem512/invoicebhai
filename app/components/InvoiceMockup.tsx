"use client";

import { motion } from "motion/react";

const lineItems = [
  { desc: "UI Design — 3 screens", qty: 3, rate: "₹8,000", amount: "₹24,000" },
  { desc: "Prototype & Dev Handoff", qty: 1, rate: "₹12,000", amount: "₹12,000" },
];

/* Light-mode CSS variable overrides so the white card renders correctly
   against the dark page background */
const lightVars = {
  "--color-ink": "#1a1b1f",
  "--color-ink-secondary": "#4a4a55",
  "--color-ink-muted": "#8a8a9a",
  "--color-border": "#e5e5ea",
  "--color-emerald": "#16a34a",
  "--color-emerald-bg": "#dcfce7",
} as React.CSSProperties;

export default function InvoiceMockup() {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Glow behind the card */}
      <div
        className="absolute -inset-10 rounded-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(94,106,210,0.16) 0%, rgba(113,112,255,0.06) 50%, transparent 80%)",
          filter: "blur(20px)",
        }}
      />

      {/* Continuously floating card */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, ease: "easeInOut", repeat: Infinity }}
      >
        {/* Gradient border wrapper — Linear's gradient border technique */}
        <motion.div
          initial={{ opacity: 0, x: 40, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
          className="rounded-[10px] p-[1px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(94,106,210,0.55) 0%, rgba(113,112,255,0.2) 50%, rgba(255,255,255,0.04) 100%)",
          }}
        >
          {/* White invoice card — explicit light-mode context */}
          <div
            className="bg-white rounded-[9px] p-6"
            style={{
              ...lightVars,
              boxShadow:
                "0 24px 80px -12px rgba(0,0,0,0.55), 0 8px 24px -8px rgba(0,0,0,0.3)",
            }}
          >
            {/* Invoice header */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <div
                    className="w-[18px] h-[18px] rounded-[3px] flex items-center justify-center shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #5e6ad2, #7170ff)",
                    }}
                  >
                    <span className="text-white text-[7px] font-bold">IB</span>
                  </div>
                  <span
                    className="text-xs font-semibold tracking-tight"
                    style={{ color: "var(--color-ink)" }}
                  >
                    InvoiceBhai
                  </span>
                </div>
                <p
                  className="text-[10px] font-mono"
                  style={{ color: "var(--color-ink-muted)" }}
                >
                  INV-2026-047
                </p>
              </div>
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 18,
                  delay: 0.75,
                }}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full"
                style={{
                  color: "var(--color-emerald)",
                  background: "var(--color-emerald-bg)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "var(--color-emerald)" }}
                />
                Paid
              </motion.span>
            </div>

            {/* From / To */}
            <div className="grid grid-cols-2 gap-4 mb-5">
              {[
                { label: "From", name: "Priya Sharma", sub: "UI/UX Designer" },
                { label: "To", name: "Acme Corp Ltd.", sub: "GSTIN: 29AABCU9603R1ZX", mono: true },
              ].map((party) => (
                <div key={party.label}>
                  <p
                    className="text-[10px] uppercase tracking-widest mb-1 font-semibold"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    {party.label}
                  </p>
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {party.name}
                  </p>
                  <p
                    className={`text-[11px] ${party.mono ? "font-mono" : ""}`}
                    style={{ color: "var(--color-ink-secondary)" }}
                  >
                    {party.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Line items */}
            <div
              className="pt-4 mb-4 space-y-3"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              {lineItems.map((item, i) => (
                <motion.div
                  key={item.desc}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.52 + i * 0.1, duration: 0.3 }}
                  className="flex items-start justify-between"
                >
                  <div>
                    <p
                      className="text-xs font-medium"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {item.desc}
                    </p>
                    <p
                      className="text-[11px] mt-0.5"
                      style={{ color: "var(--color-ink-muted)" }}
                    >
                      {item.qty} × {item.rate}
                    </p>
                  </div>
                  <span
                    className="text-xs font-semibold tabular-nums"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {item.amount}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Totals */}
            <div
              className="pt-3 mb-5 space-y-1.5"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              {[
                { label: "Subtotal", value: "₹36,000", bold: false },
                { label: "GST 18% (IGST)", value: "₹6,480", bold: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between text-[11px]"
                  style={{ color: "var(--color-ink-secondary)" }}
                >
                  <span>{row.label}</span>
                  <span className="tabular-nums">{row.value}</span>
                </div>
              ))}
              <div
                className="flex justify-between text-[13px] font-semibold pt-1.5"
                style={{
                  color: "var(--color-ink)",
                  borderTop: "1px solid var(--color-border)",
                }}
              >
                <span>Total Due</span>
                <span className="tabular-nums">₹42,480</span>
              </div>
            </div>

            {/* Pay button */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.35 }}
              className="w-full text-white text-[12px] font-medium py-2.5 rounded text-center cursor-default select-none"
              style={{
                background:
                  "linear-gradient(135deg, #5e6ad2 0%, #7170ff 100%)",
              }}
            >
              Pay ₹42,480 via UPI / Card
            </motion.div>

            <p
              className="text-center text-[10px] mt-3"
              style={{ color: "var(--color-ink-muted)" }}
            >
              Due 30 Apr 2026 · Powered by InvoiceBhai
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating chip — revenue — Linear card style */}
      <motion.div
        initial={{ opacity: 0, x: -28, scale: 0.88 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 22, delay: 1.1 }}
        className="absolute -left-12 top-[28%] rounded-lg p-3 hidden lg:block"
        style={{
          background: "#0f1011",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 8px 28px -6px rgba(0,0,0,0.5)",
        }}
      >
        <p className="text-[10px] text-ink-faint mb-1 font-medium tracking-wide uppercase">
          This month
        </p>
        <p className="text-[17px] font-semibold text-ink leading-none tracking-[-0.022em]">
          ₹3.2L
        </p>
        <p className="text-[11px] text-emerald font-medium mt-1.5">↑ 24%</p>
      </motion.div>

      {/* Floating chip — collection */}
      <motion.div
        initial={{ opacity: 0, x: 28, scale: 0.88 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 22, delay: 1.25 }}
        className="absolute -right-10 bottom-[18%] rounded-lg p-3 hidden lg:block"
        style={{
          background: "#0f1011",
          border: "1px solid rgba(255,255,255,0.07)",
          boxShadow: "0 8px 28px -6px rgba(0,0,0,0.5)",
        }}
      >
        <p className="text-[10px] text-ink-faint mb-1 font-medium tracking-wide uppercase">
          Collected
        </p>
        <p className="text-[17px] font-semibold text-ink leading-none tracking-[-0.022em]">
          92%
        </p>
        <p className="text-[11px] text-ink-muted mt-1.5">of invoiced</p>
      </motion.div>
    </div>
  );
}
