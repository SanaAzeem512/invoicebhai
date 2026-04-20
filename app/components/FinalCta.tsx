"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageCircle, ArrowRight } from "lucide-react";
import { WA_URL } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !contentRef.current) return;

    gsap.fromTo(contentRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative py-32 lg:py-40 overflow-hidden bg-green"
    >
      {/* Ghosted watermark "60" — decorative */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none"
        aria-hidden="true"
      >
        <span
          className="font-heading font-extrabold text-ink/[0.06]"
          style={{ fontSize: "clamp(14rem, 36vw, 28rem)", lineHeight: 1 }}
        >
          60
        </span>
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative max-w-5xl mx-auto px-6 lg:px-12">
        <p className="text-ink/50 text-xs font-bold tracking-[0.3em] uppercase mb-6">
          Free to start
        </p>

        <h2
          className="font-heading font-extrabold text-ink leading-[1.02] mb-8"
          style={{ fontSize: "clamp(2.8rem, 6.5vw, 5.5rem)" }}
        >
          Your first invoice,
          <br />
          60 seconds away.
        </h2>

        <p className="text-ink/60 text-xl mb-10 max-w-lg leading-relaxed">
          No app. Just WhatsApp.
          <br />
          Start with 5 free invoices every month. No credit card needed.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={WA_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-ink text-white-pure text-base font-heading font-bold hover:bg-ink/85 transition-colors duration-200 shadow-2xl shadow-ink/25"
          >
            <MessageCircle size={18} strokeWidth={2} />
            Open WhatsApp — it&apos;s free
            <ArrowRight size={16} />
          </a>
          <p className="text-ink/50 text-sm">
            Free tier included · No credit card · Upgrade when you need more
          </p>
        </div>
      </div>
    </section>
  );
}
