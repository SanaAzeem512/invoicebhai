"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    number: "01",
    title: "E-Invoice & eWay Bills",
    description: "IRN generation, QR codes, and eWay bill support built in. Every invoice is legally compliant with GST regulations — automatically.",
  },
  {
    number: "02",
    title: "HSN / SAC Auto-Detection",
    description: "Describe your product or service in plain language. InvoiceBhai matches it to the correct HSN or SAC code with CGST, SGST, and IGST split.",
  },
  {
    number: "03",
    title: "English & हिंदी",
    description: "Send messages in English or Hindi — or mix both. The AI understands you either way and generates the invoice correctly.",
  },
  {
    number: "04",
    title: "Unlimited Contacts",
    description: "Store every client and vendor with their GST number, address, and payment terms. One-tap recall next invoice, zero re-typing.",
  },
  {
    number: "05",
    title: "Custom Templates",
    description: "Your logo, your colors, your layout. Pre-built professional templates or fully custom — sent as a branded PDF via WhatsApp.",
  },
  {
    number: "06",
    title: "SOC-2 Level Security",
    description: "Enterprise-grade data protection. End-to-end encryption, data residency in India, and audit-ready compliance. Your financials stay yours.",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs    = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    rowRefs.current.forEach((row, i) => {
      if (!row) return;
      gsap.fromTo(row,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 88%" },
          delay: (i % 2) * 0.08,
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="features" className="bg-surface py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">

        <div className="mb-16 lg:mb-20">
          <p className="text-green text-xs font-bold tracking-[0.3em] uppercase mb-4">Under the hood</p>
          <h2
            className="font-heading font-extrabold text-ink leading-[1.05]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            Built for India&apos;s
            <br />tax reality.
          </h2>
        </div>

        <div className="divide-y divide-border">
          {FEATURES.map((f, i) => (
            <div
              key={f.number}
              ref={el => { rowRefs.current[i] = el; }}
              className="flex flex-col md:grid md:grid-cols-[96px_1fr_1fr] md:items-start gap-2 md:gap-10 py-8 md:py-10"
            >
              <div
                className="font-heading font-extralight text-ink/10 leading-none select-none"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 200 }}
              >
                {f.number}
              </div>
              <h3
                className="font-heading font-bold text-ink leading-tight"
                style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
              >
                {f.title}
              </h3>
              <p className="text-ink-muted text-sm md:text-base leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
