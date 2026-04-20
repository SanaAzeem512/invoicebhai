"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AccuracySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const numRef     = useRef<HTMLSpanElement>(null);
  const labelRef   = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!numRef.current || !labelRef.current) return;

    gsap.set(labelRef.current, { opacity: 0, y: 24 });

    if (reduced) {
      if (numRef.current) numRef.current.textContent = "99.8";
      gsap.set(labelRef.current, { opacity: 1, y: 0 });
      return;
    }

    const proxy = { val: 0 };

    const tl = gsap.timeline();

    tl
      /* Counter ticks up like an odometer */
      .to(proxy, {
        val: 99.8,
        ease: "power1.inOut",
        duration: 0.75,
        onUpdate() {
          if (numRef.current) {
            numRef.current.textContent = proxy.val.toFixed(1);
          }
        },
      }, 0)
      /* Label slides up after counter climbs */
      .to(labelRef.current, {
        opacity: 1,
        y: 0,
        ease: "power3.out",
        duration: 0.35,
      }, 0.55);

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=180%",
      pin: true,
      scrub: 1.1,
      animation: tl,
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-white"
    >
      <div className="text-center px-6 select-none">
        {/* Counter */}
        <div
          className="font-heading font-extrabold text-ink leading-none"
          style={{ fontSize: "clamp(3.5rem, 18vw, 18rem)", fontVariantNumeric: "tabular-nums" }}
        >
          <span ref={numRef}>0.0</span>
          <span
            className="text-green"
            style={{ fontSize: "0.45em", verticalAlign: "super", lineHeight: 1 }}
          >
            %
          </span>
        </div>

        {/* Label */}
        <div ref={labelRef} className="mt-6">
          <p
            className="font-heading font-bold text-green"
            style={{ fontSize: "clamp(1.5rem, 4vw, 3rem)" }}
          >
            accuracy.
          </p>
          <p className="text-ink-muted text-lg mt-3 max-w-sm mx-auto">
            Every invoice. Every field. Every time.
          </p>
        </div>
      </div>
    </section>
  );
}
