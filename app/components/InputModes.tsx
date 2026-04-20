"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Keyboard, Mic, Camera, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const MODES = [
  {
    icon: Keyboard,
    label: "Type it",
    hint: "Most common",
    bubble: (
      <div className="space-y-1.5">
        <div className="px-3 py-2 rounded-2xl rounded-tr-sm text-xs leading-relaxed" style={{ backgroundColor: "#D9FDD3", maxWidth: "90%" }}>
          <p className="text-gray-800">Invoice for Rajan Traders</p>
          <p className="text-gray-800">Plywood ×50 — ₹85,000</p>
          <p className="text-gray-800">Hardware — ₹12,000</p>
        </div>
      </div>
    ),
    desc: "Just describe your invoice in plain language. English or हिंदी — both work.",
    accent: "#25D366",
  },
  {
    icon: Mic,
    label: "Say it",
    hint: "Hands-free",
    bubble: (
      <div className="px-3 py-2.5 rounded-2xl rounded-tr-sm flex items-center gap-2.5" style={{ backgroundColor: "#D9FDD3", width: "85%" }}>
        <div className="w-7 h-7 rounded-full bg-green flex items-center justify-center shrink-0">
          <Mic size={13} className="text-white" />
        </div>
        <div className="flex items-center gap-0.5 flex-1">
          {[3, 6, 10, 7, 12, 5, 9, 4, 11, 6, 8, 3, 10, 7, 5].map((h, i) => (
            <div key={i} className="rounded-full bg-green-deep" style={{ width: 2, height: h, opacity: 0.7 }} />
          ))}
        </div>
        <span className="text-[11px] text-gray-500 shrink-0">0:23</span>
      </div>
    ),
    desc: "Record a quick voice note while driving or on-site. AI transcribes and builds the invoice.",
    accent: "#128C7E",
  },
  {
    icon: Camera,
    label: "Snap it",
    hint: "Upload any receipt",
    bubble: (
      <div className="rounded-2xl rounded-tr-sm overflow-hidden" style={{ width: "75%", backgroundColor: "#D9FDD3" }}>
        <div className="w-full flex items-center justify-center" style={{ height: 72, backgroundColor: "#c8f7c5" }}>
          <Camera size={22} className="text-green-dark opacity-60" />
        </div>
        <div className="px-3 py-1.5 flex items-center justify-between">
          <p className="text-[11px] text-gray-600">Receipt.jpg</p>
          <p className="text-[10px] text-gray-400">9:41</p>
        </div>
      </div>
    ),
    desc: "Photograph a handwritten note or printed receipt. AI extracts every line item.",
    accent: "#075E54",
  },
];

export default function InputModes() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const cardsRef    = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.fromTo(headerRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.75, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 85%" },
      }
    );

    const cards = cardsRef.current?.querySelectorAll(".mode-card");
    if (cards?.length) {
      gsap.fromTo(cards,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.15,
          scrollTrigger: { trigger: cardsRef.current, start: "top 80%" },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <p className="text-green text-xs font-bold tracking-[0.3em] uppercase mb-4">Any input. Any situation.</p>
          <h2
            className="font-heading font-extrabold text-ink leading-tight"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            Type it. Say it.{" "}
            <span className="text-ink-muted">Snap it.</span>
          </h2>
          <p className="text-ink-muted text-lg mt-4 max-w-xl">
            Send invoice details however it&apos;s convenient. InvoiceBhai reads all three.
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <div key={mode.label} className="mode-card flex flex-col rounded-2xl border border-border overflow-hidden">
                {/* WA chat preview */}
                <div className="px-4 pt-4 pb-6 flex flex-col gap-3" style={{ backgroundColor: "#EAE6DF" }}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 rounded-full bg-green flex items-center justify-center">
                      <span className="text-white text-[8px] font-bold">IB</span>
                    </div>
                    <span className="text-[11px] text-gray-600 font-medium">InvoiceBhai</span>
                  </div>
                  <div className="flex justify-end">{mode.bubble}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-px flex-1" style={{ backgroundColor: `${mode.accent}40` }} />
                    <span className="text-[10px] font-semibold" style={{ color: mode.accent }}>Invoice in &lt;60s</span>
                    <ArrowRight size={10} style={{ color: mode.accent }} />
                  </div>
                </div>

                {/* Card footer */}
                <div className="px-5 py-5 bg-white flex-1">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: `${mode.accent}15` }}>
                      <Icon size={15} style={{ color: mode.accent }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-heading font-bold text-ink text-base">{mode.label}</p>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: `${mode.accent}15`, color: mode.accent }}>
                          {mode.hint}
                        </span>
                      </div>
                      <p className="text-ink-muted text-sm leading-relaxed">{mode.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
