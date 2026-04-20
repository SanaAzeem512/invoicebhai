"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, ArrowRight, Download, CheckCheck } from "lucide-react";
import { gsap } from "gsap";
import { WA_URL } from "@/lib/constants";

type ChatStep = 0 | 1 | 2 | 3 | 4 | 5;

const AVATARS = [
  { initials: "R", color: "#25D366" },
  { initials: "P", color: "#128C7E" },
  { initials: "A", color: "#075E54" },
  { initials: "V", color: "#25D366" },
];

function InvoiceCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden w-[230px] shadow-lg">
      <div className="px-3 pt-3 pb-2 border-b border-gray-100">
        <p className="text-[9px] font-bold uppercase tracking-widest text-green-dark mb-1">Tax Invoice · GST Ready</p>
        <p className="font-heading font-bold text-ink text-sm">#IB-2204 · Rajan Traders</p>
        <p className="text-ink-muted text-[11px] mt-0.5">18 Apr 2026 · Due: 23 Apr 2026</p>
      </div>
      <div className="px-3 py-2 bg-green-tint">
        <p className="font-heading font-extrabold text-xl text-ink">₹1,24,400</p>
        <p className="text-[11px] text-ink-muted mt-0.5">incl. 18% GST · PDF ready</p>
      </div>
      <div className="flex border-t border-gray-100">
        <button className="flex-1 flex items-center justify-center gap-1 py-2 text-[11px] font-semibold text-ink-muted border-r border-gray-100 hover:bg-surface transition-colors">
          <Download size={10} /> Preview
        </button>
        <button className="flex-1 flex items-center justify-center gap-1 py-2 text-[11px] font-bold text-green-dark hover:bg-green-tint transition-colors">
          <MessageCircle size={10} /> Forward
        </button>
      </div>
    </div>
  );
}

function onPhoneTilt(e: React.MouseEvent<HTMLDivElement>, el: HTMLDivElement) {
  const { left, top, width, height } = el.getBoundingClientRect();
  const x = ((e.clientX - left) / width - 0.5) * 14;
  const y = ((e.clientY - top) / height - 0.5) * -14;
  gsap.to(el, { rotateY: x, rotateX: y, transformPerspective: 800, ease: "power2.out", duration: 0.4 });
}

function onPhoneUntilt(el: HTMLDivElement) {
  gsap.to(el, { rotateY: 0, rotateX: 0, ease: "power3.out", duration: 0.6 });
}

export default function Hero() {
  const [step, setStep] = useState<ChatStep>(0);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 800),
      setTimeout(() => setStep(2), 2000),
      setTimeout(() => setStep(3), 2700),
      setTimeout(() => setStep(4), 4000),
      setTimeout(() => setStep(5), 4800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="relative h-screen flex items-center px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-[55fr_45fr] gap-12 items-center pt-16">

        {/* ── Left: Headline + CTA ───────────── */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green/40 bg-green-tint mb-5 ib-fade-up" style={{ animationDelay: "0ms" }}>
            <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
            <span className="text-xs font-semibold text-green-dark tracking-wide">WhatsApp-native · No app needed</span>
          </div>

          {/* Headline */}
          <h1
            className="font-heading font-extrabold text-ink leading-[1.04] mb-4 ib-fade-up"
            style={{ fontSize: "clamp(2.2rem, 4.2vw, 4rem)", animationDelay: "80ms" }}
          >
            GST invoices.<br />
            From WhatsApp.<br />
            <span className="text-green">60 seconds.</span>
          </h1>

          {/* Sub */}
          <p className="text-ink-muted text-base leading-relaxed max-w-md mb-7 ib-fade-up" style={{ animationDelay: "160ms" }}>
            Type your invoice details in WhatsApp. InvoiceBhai builds a compliant PDF in seconds — no app, no dashboard, no training.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start gap-3 mb-8 ib-fade-up" style={{ animationDelay: "240ms" }}>
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-green text-white-pure rounded-lg font-heading font-bold text-base hover:bg-green-deep transition-colors shadow-lg shadow-green/25"
            >
              <MessageCircle size={18} />
              Try free on WhatsApp
              <ArrowRight size={16} />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-border text-ink rounded-lg font-semibold text-base hover:border-ink transition-colors"
            >
              See how it works
            </a>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-3 ib-fade-up" style={{ animationDelay: "320ms" }}>
            <div className="flex -space-x-2">
              {AVATARS.map((a, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-white-pure flex items-center justify-center text-white-pure text-xs font-bold"
                  style={{ backgroundColor: a.color }}
                >
                  {a.initials}
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">30+ professions use InvoiceBhai</p>
              <p className="text-xs text-ink-muted">7-day free trial · No credit card needed</p>
            </div>
          </div>
        </div>

        {/* ── Right: WA Chat mockup ──────────── */}
        <div className="relative hidden md:flex justify-center">
          {/* Phone card */}
          <div
            ref={phoneRef}
            onMouseMove={(e) => phoneRef.current && onPhoneTilt(e, phoneRef.current)}
            onMouseLeave={() => phoneRef.current && onPhoneUntilt(phoneRef.current)}
            className="w-full max-w-[340px] rounded-2xl overflow-hidden shadow-2xl border border-gray-200"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif", transformStyle: "preserve-3d" }}
          >
            {/* WA header */}
            <div className="flex items-center gap-2.5 px-4 py-3 bg-green-dark">
              <div className="w-8 h-8 rounded-full bg-green flex items-center justify-center text-white-pure text-xs font-bold shrink-0">IB</div>
              <div className="flex-1">
                <p className="text-white-pure font-semibold text-sm leading-none">InvoiceBhai</p>
                <p className="text-white-pure/70 text-xs">online · GST invoicing</p>
              </div>
            </div>

            {/* Chat body */}
            <div className="px-3 py-4 space-y-2 min-h-[380px] bg-wa-chat-bg">
              {/* Date chip */}
              <div className="flex justify-center mb-2">
                <span className="bg-white/80 text-gray-500 text-[10px] px-2.5 py-0.5 rounded-full">Today</span>
              </div>

              {/* User message — always visible */}
              <div className="flex justify-end">
                <div className="px-3 py-2 rounded-2xl rounded-tr-sm max-w-[85%] shadow-sm bg-green-light">
                  <p className="text-xs text-ink leading-relaxed whitespace-pre-line">{"Invoice for Rajan Traders\n3 items:\n- Plywood sheets ×50 = ₹85,000\n- Hardware fittings = ₹12,000\n- Labour charges = ₹8,000"}</p>
                  <p className="text-[10px] text-right text-ink-muted/70 mt-1 flex items-center justify-end gap-1">9:40 <CheckCheck size={12} className="text-green-deep" /></p>
                </div>
              </div>

              {/* Step 1: Typing */}
              {step === 1 && (
                <div className="flex items-start ib-msg-in">
                  <div className="flex gap-1 px-3 py-2.5 bg-white rounded-2xl rounded-bl-sm shadow-sm">
                    <span className="ib-dot w-1.5 h-1.5 rounded-full bg-gray-400" />
                    <span className="ib-dot w-1.5 h-1.5 rounded-full bg-gray-400" />
                    <span className="ib-dot w-1.5 h-1.5 rounded-full bg-gray-400" />
                  </div>
                </div>
              )}

              {/* Step 2+: Bot response */}
              {step >= 2 && (
                <div className="flex items-start ib-msg-in">
                  <div className="px-3 py-2 bg-white rounded-2xl rounded-bl-sm max-w-[85%] shadow-sm">
                    <p className="text-xs text-ink leading-relaxed">{"Got it! Building your invoice ✨\n✓ GST @ 18% applied\n✓ HSN codes matched automatically"}</p>
                    <p className="text-[10px] text-gray-400 mt-1">9:41</p>
                  </div>
                </div>
              )}

              {/* Step 3: Typing again */}
              {step === 3 && (
                <div className="flex items-start ib-msg-in">
                  <div className="flex gap-1 px-3 py-2.5 bg-white rounded-2xl rounded-bl-sm shadow-sm">
                    <span className="ib-dot w-1.5 h-1.5 rounded-full bg-gray-400" />
                    <span className="ib-dot w-1.5 h-1.5 rounded-full bg-gray-400" />
                    <span className="ib-dot w-1.5 h-1.5 rounded-full bg-gray-400" />
                  </div>
                </div>
              )}

              {/* Step 4+: Invoice card */}
              {step >= 4 && (
                <div className="flex items-start ib-msg-in">
                  <InvoiceCard />
                </div>
              )}

              {/* Step 5+: Ready message */}
              {step >= 5 && (
                <div className="flex items-start ib-msg-in">
                  <div className="px-3 py-2 bg-white rounded-2xl rounded-bl-sm max-w-[85%] shadow-sm">
                    <p className="text-xs text-ink">Ready! Share directly with Rajan Traders? 📤</p>
                    <p className="text-[10px] text-gray-400 mt-1">9:42</p>
                  </div>
                </div>
              )}
            </div>

            {/* Input bar */}
            <div className="flex items-center gap-2 px-3 py-2 border-t border-gray-200 bg-[#F0F2F5]">
              <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-xs text-gray-400">Type a message</div>
            </div>
          </div>

          {/* Floating badge — top right */}
          {step >= 5 && (
            <div className="absolute -top-4 -right-4 bg-white border border-border rounded-xl px-3 py-2 shadow-lg ib-fade-up ib-badge-a">
              <p className="text-[11px] font-bold text-ink">Invoice sent ✓</p>
              <p className="text-[10px] text-ink-muted">Just now · ₹1,24,400</p>
            </div>
          )}

          {/* Floating badge — bottom left */}
          {step >= 5 && (
            <div className="absolute -bottom-4 -left-4 bg-green-tint border border-green/30 rounded-xl px-3 py-2 shadow-lg ib-fade-up ib-badge-b">
              <p className="text-[11px] font-bold text-green-dark">PDF ready ↗</p>
              <p className="text-[10px] text-ink-muted">Rajan Traders · share now</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
