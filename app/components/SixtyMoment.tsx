"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SixtyMoment() {
  const sectionRef = useRef<HTMLElement>(null);
  const sixRef     = useRef<HTMLDivElement>(null);
  const zeroRef    = useRef<HTMLDivElement>(null);
  const subRef     = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!sixRef.current || !zeroRef.current || !subRef.current) return;

    gsap.set(sixRef.current,  { x: "-55vw" });
    gsap.set(zeroRef.current, { x: "55vw" });
    gsap.set(subRef.current,  { opacity: 0, y: 36 });

    if (reduced) {
      gsap.set([sixRef.current, zeroRef.current], { x: 0 });
      gsap.set(subRef.current, { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();

    tl
      /* letters slam together */
      .to([sixRef.current, zeroRef.current], {
        x: 0,
        ease: "power3.out",
        duration: 0.5,
      }, 0)
      /* tiny overshoot squeeze — feels physical */
      .to([sixRef.current, zeroRef.current], {
        scaleX: 0.96,
        duration: 0.08,
        ease: "power2.in",
        yoyo: true,
        repeat: 1,
      }, 0.48)
      /* subtext rises into view */
      .to(subRef.current, {
        opacity: 1,
        y: 0,
        ease: "power3.out",
        duration: 0.45,
      }, 0.65);

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=200%",
      pin: true,
      scrub: 1.1,
      animation: tl,
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-ink"
    >
      {/* Split digits */}
      <div className="flex items-center">
        <div
          ref={sixRef}
          className="font-heading font-extrabold text-green select-none"
          style={{ fontSize: "clamp(6rem, 25vw, 20rem)", lineHeight: 1 }}
        >
          6
        </div>
        <div
          ref={zeroRef}
          className="font-heading font-extrabold text-green select-none"
          style={{ fontSize: "clamp(6rem, 25vw, 20rem)", lineHeight: 1 }}
        >
          0
        </div>
      </div>

      {/* Subtext */}
      <div ref={subRef} className="text-center mt-8 px-6">
        <p
          className="font-heading font-bold text-white-pure leading-tight"
          style={{ fontSize: "clamp(1.6rem, 4vw, 3.2rem)" }}
        >
          seconds per invoice.
        </p>
        <p className="text-ink-muted text-lg md:text-xl mt-3 max-w-md mx-auto">
          Not hours. Not forms. Not dashboards.
        </p>
      </div>
    </section>
  );
}
