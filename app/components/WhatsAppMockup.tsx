"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";

function TypingDots() {
  return (
    <div
      className="flex items-center gap-1 px-3 py-2.5 rounded-xl rounded-tl-sm w-fit"
      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.07)" }}
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block w-1.5 h-1.5 rounded-full"
          style={{ background: "#62666d" }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.55, delay: i * 0.1, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export default function WhatsAppMockup() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 700);
    const t2 = setTimeout(() => setStep(2), 1600);
    const t3 = setTimeout(() => setStep(3), 3000);
    const t4 = setTimeout(() => setStep(4), 3600);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  return (
    <div className="relative w-full max-w-[360px] mx-auto">
      {/* Ambient glow */}
      <div
        className="absolute -inset-8 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(37,211,102,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Chat window */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: "#0d0e0f",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow:
            "0 0 0 1px rgba(37,211,102,0.06), 0 32px 80px -16px rgba(0,0,0,0.6)",
        }}
      >
        {/* Top bar */}
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ background: "#141516", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
            style={{
              background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
            }}
          >
            <span className="text-white text-[10px] font-bold">IB</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-ink tracking-[-0.012em]">
              InvoiceBhai AI
            </p>
            <div className="flex items-center gap-1">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#25d366" }}
              />
              <span className="text-[10px] text-ink-faint">online</span>
            </div>
          </div>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#62666d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
          </svg>
        </div>

        {/* Messages */}
        <div className="p-4 space-y-3" style={{ minHeight: 300 }}>

          {/* User message */}
          <AnimatePresence>
            {step >= 1 && (
              <motion.div
                key="user"
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className="flex justify-end"
              >
                <div
                  className="max-w-[78%] px-3 py-2 rounded-xl rounded-tr-sm text-[12px] text-ink leading-[1.5]"
                  style={{
                    background: "rgba(94,106,210,0.18)",
                    border: "1px solid rgba(94,106,210,0.22)",
                  }}
                >
                  Invoice for Rahul Mehta — Website Design ₹15,000 with 18% GST
                  <div className="text-right text-[10px] text-ink-faint mt-1 flex items-center justify-end gap-1">
                    10:32 AM
                    <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
                      <path d="M1 4l2.5 2.5L7 3M7 4l2.5 2.5L13 3" stroke="#7170ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bot typing */}
          <AnimatePresence>
            {step === 2 && (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <TypingDots />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bot ack */}
          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                key="ack"
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
              >
                <div
                  className="w-fit max-w-[78%] px-3 py-2 rounded-xl rounded-tl-sm text-[12px] text-ink-muted leading-[1.5]"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  ✅ Got it! Here&apos;s your GST invoice:
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Invoice card */}
          <AnimatePresence>
            {step >= 4 && (
              <motion.div
                key="invoice"
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.09)" }}
              >
                {/* Card header */}
                <div
                  className="flex items-center justify-between px-3.5 py-2.5"
                  style={{ background: "#141516", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <span className="text-[11px] font-mono text-ink-faint">INV-2024-047</span>
                  <span
                    className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(39,166,68,0.12)", color: "#27a644" }}
                  >
                    ● Ready
                  </span>
                </div>

                {/* Card body */}
                <div className="px-3.5 py-3 space-y-1.5" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <p className="text-[11px] text-ink-muted mb-2">Rahul Mehta · Website Design</p>
                  {[
                    { label: "Subtotal", value: "₹15,000" },
                    { label: "IGST  18%", value: "+₹2,700" },
                  ].map((r) => (
                    <div key={r.label} className="flex justify-between">
                      <span className="text-[10px] font-mono text-ink-faint">{r.label}</span>
                      <span className="text-[10px] font-mono text-ink-muted">{r.value}</span>
                    </div>
                  ))}
                  <div
                    className="flex justify-between pt-1.5"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
                  >
                    <span className="text-[12px] font-semibold text-ink">Total</span>
                    <span className="text-[12px] font-semibold text-ink">₹17,700</span>
                  </div>
                </div>

                {/* Actions */}
                <div
                  className="flex gap-2 p-3"
                  style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <button
                    className="flex-1 text-[11px] font-medium py-1.5 rounded-md transition-all duration-150"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      color: "#d0d6e0",
                      border: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    Share PDF
                  </button>
                  <button
                    className="flex-1 text-[11px] font-medium py-1.5 rounded-md transition-all duration-150"
                    style={{
                      background: "rgba(37,211,102,0.1)",
                      color: "#25d366",
                      border: "1px solid rgba(37,211,102,0.2)",
                    }}
                  >
                    Payment Link
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input bar (decorative) */}
        <div
          className="flex items-center gap-2 px-3 py-2.5"
          style={{ background: "#141516", borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div
            className="flex-1 h-8 rounded-full px-3 flex items-center"
            style={{ background: "rgba(255,255,255,0.05)" }}
          >
            <span className="text-[11px] text-ink-faint">Message InvoiceBhai AI...</span>
          </div>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4 20-7z" />
            </svg>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
