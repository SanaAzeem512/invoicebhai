"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PANELS = [
  {
    num: "01",
    word: "Chat.",
    desc: "Send a WhatsApp message with items, amounts, client name. Speak naturally — in any language.",
    bg: "#111111",
    numColor: "#25D366",
    wordColor: "#FAFAFA",
    descColor: "#6B7280",
  },
  {
    num: "02",
    word: "Generate.",
    desc: "AI reads your message and builds a GST-compliant invoice in under 60 seconds. HSN codes, tax slabs — all handled.",
    bg: "#064E3B",
    numColor: "#6EE7B7",
    wordColor: "#DCFCE7",
    descColor: "#A7F3D0",
  },
  {
    num: "03",
    word: "Send.",
    desc: "Forward the PDF directly from WhatsApp. From conversation to paid invoice — no context switch, no app.",
    bg: "#25D366",
    numColor: "#064E3B",
    wordColor: "#064E3B",
    descColor: "#065F46",
  },
];

export default function StepMoments() {
  const sectionRef  = useRef<HTMLElement>(null);
  const trackRef    = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!trackRef.current) return;

    /* Panel 2 & 3 content start hidden — panel 1 is always visible */
    contentRefs.current.slice(1).forEach(el => {
      if (el) gsap.set(el, { y: 48, opacity: 0 });
    });

    if (reduced) {
      contentRefs.current.forEach(el => {
        if (el) gsap.set(el, { y: 0, opacity: 1 });
      });
      return;
    }

    /*
     * Timeline structure (position parameter creates hold gaps):
     *
     * 0.0 ──── 0.7 : panel 1 holds (user reads it)
     * 0.7 ──── 1.1 : slide panel 1 → 2
     * 1.1 ──── 1.8 : panel 2 holds
     * 1.8 ──── 2.2 : slide panel 2 → 3
     * 2.2 ──── 2.9 : panel 3 holds (pins at final state)
     *
     * With end="+=500%", each 0.1 timeline unit ≈ 17vh of scroll.
     * A 0.7-unit hold ≈ ~120vh — comfortable reading time per panel.
     */
    const HOLD  = 0.7;
    const SLIDE = 0.4;

    const tl = gsap.timeline();

    /* Slide 1 → 2 */
    tl.to(trackRef.current, {
      x: "-100vw",
      ease: "power1.inOut",
      duration: SLIDE,
    }, HOLD);

    /* Panel 2 content arrives near center of slide */
    tl.to(contentRefs.current[1], {
      y: 0, opacity: 1,
      ease: "power3.out",
      duration: 0.2,
    }, HOLD + SLIDE * 0.6);

    /* Slide 2 → 3 */
    tl.to(trackRef.current, {
      x: "-200vw",
      ease: "power1.inOut",
      duration: SLIDE,
    }, HOLD * 2 + SLIDE);

    /* Panel 3 content arrives near center of slide */
    tl.to(contentRefs.current[2], {
      y: 0, opacity: 1,
      ease: "power3.out",
      duration: 0.2,
    }, HOLD * 2 + SLIDE + SLIDE * 0.6);

    /* Force timeline to extend so panel 3 has hold time too */
    tl.set({}, {}, HOLD * 3 + SLIDE * 2);

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=500%",
      pin: true,
      scrub: 1.5,
      animation: tl,
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} id="how" className="relative h-screen overflow-hidden">
      {/* Horizontal track — 3 full-viewport panels side by side */}
      <div
        ref={trackRef}
        className="flex h-full"
        style={{ width: "300vw" }}
      >
        {PANELS.map((panel, i) => (
          <div
            key={i}
            className="relative flex flex-col items-center justify-center px-8 md:px-20 shrink-0 overflow-hidden"
            style={{ width: "100vw", backgroundColor: panel.bg }}
          >
            <div
              ref={el => { contentRefs.current[i] = el; }}
              className="text-center w-full"
            >
              <p
                className="text-xs font-bold tracking-[0.3em] uppercase mb-5"
                style={{ color: panel.numColor }}
              >
                Step {panel.num} of 03
              </p>
              <h2
                className="font-heading font-extrabold leading-none mb-6 md:mb-8"
                style={{
                  fontSize: "clamp(1.8rem, 9vw, 8rem)",
                  color: panel.wordColor,
                }}
              >
                {panel.word}
              </h2>
              <p
                className="text-base md:text-xl max-w-sm md:max-w-md mx-auto leading-relaxed"
                style={{ color: panel.descColor }}
              >
                {panel.desc}
              </p>
            </div>

            {/* Panel progress indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {PANELS.map((_, j) => (
                <div
                  key={j}
                  className="rounded-full transition-all"
                  style={{
                    width: i === j ? 24 : 6,
                    height: 6,
                    backgroundColor: i === j ? panel.numColor : `${panel.numColor}40`,
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
