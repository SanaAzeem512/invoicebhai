"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROWS = [
  {
    items: ["Photographer", "Architect", "Doctor", "Lawyer", "Consultant", "Designer", "Builder", "Chartered Accountant", "Nutritionist", "Interior Designer", "Event Planner"],
    speed: "10s",
    reverse: false,
    color: "#FAFAFA",
    size: "clamp(1.6rem, 3vw, 2.6rem)",
    weight: 700,
    opacity: 1,
  },
  {
    items: ["Plumber", "Electrician", "Personal Trainer", "Dentist", "Teacher", "Wedding Planner", "Software Developer", "Stylist", "Gym Owner", "Freelancer", "Marketing Agency"],
    speed: "13s",
    reverse: true,
    color: "#25D366",
    size: "clamp(2rem, 4vw, 3.4rem)",
    weight: 800,
    opacity: 1,
  },
  {
    items: ["Mechanic", "Chef", "Physiotherapist", "Contractor", "Content Creator", "Tutor", "CA Firm", "Tailor", "Carpenter", "Driving Instructor", "Yoga Instructor"],
    speed: "8s",
    reverse: false,
    color: "#FAFAFA",
    size: "clamp(1.2rem, 2.2vw, 2rem)",
    weight: 600,
    opacity: 0.3,
  },
];

function MarqueeRow({ items, speed, reverse, color, size, weight, opacity }: (typeof ROWS)[number]) {
  const doubled = [...items, ...items];
  const animStyle: React.CSSProperties = {
    animationName: "ib-marquee",
    animationDuration: "var(--marquee-dur)",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    animationDirection: reverse ? "reverse" : "normal",
    display: "flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    willChange: "transform",
  };
  return (
    <div className="overflow-hidden py-1.5 marquee-row" style={{ opacity, "--marquee-dur": speed } as React.CSSProperties}>
      <div className="marquee-track" style={animStyle}>
        {doubled.map((item, i) => (
          <span key={i} className="font-heading shrink-0" style={{ fontSize: size, fontWeight: weight, color, paddingRight: "2.5rem" }}>
            {item}
            <span style={{ color: "#25D366", paddingLeft: "2.5rem", fontWeight: 300, opacity: 0.6 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProfessionMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !headerRef.current) return;

    gsap.fromTo(headerRef.current,
      { y: 32, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 85%" },
      }
    );
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-20 overflow-hidden" style={{ backgroundColor: "#0D0D0D" }}>

      {/* Header */}
      <div ref={headerRef} className="max-w-5xl mx-auto px-6 lg:px-12 mb-14">
        <p className="text-green text-xs font-bold tracking-[0.3em] uppercase mb-4">Who uses InvoiceBhai</p>
        <h2
          className="font-heading font-extrabold text-white-pure leading-tight"
          style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
        >
          For every business that
          <br />
          <span className="text-green">sends an invoice.</span>
        </h2>
      </div>

      {/* Marquee rows with edge vignettes */}
      <div className="relative">
        {/* Left vignette */}
        <div
          className="absolute inset-y-0 left-0 w-24 md:w-48 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #0D0D0D 0%, transparent 100%)" }}
        />
        {/* Right vignette */}
        <div
          className="absolute inset-y-0 right-0 w-24 md:w-48 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #0D0D0D 0%, transparent 100%)" }}
        />

        <div className="flex flex-col gap-1">
          {ROWS.map((row, i) => <MarqueeRow key={i} {...row} />)}
        </div>
      </div>

      {/* Footer note */}
      <div className="max-w-5xl mx-auto px-6 lg:px-12 mt-14">
        <p className="text-ink-muted text-base">
          30+ professions · Works in{" "}
          <span className="text-white-pure font-medium">English</span> and{" "}
          <span className="text-white-pure font-medium">हिंदी</span>
        </p>
      </div>
    </section>
  );
}
