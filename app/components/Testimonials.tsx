"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const QUOTES = [
  {
    text: "Haha at first it sounded like it was too good to be true but little did I know I was in for such a surprise. It is that good. I'm genuinely impressed.",
    name: "Rajesh Kumar",
    role: "Business Owner",
    city: "Bihar",
    initial: "R",
    color: "#25D366",
  },
  {
    text: "Its like you got a very professional accountant at a fraction of the cost. I have never had a pleasant moment when it comes to Invoicing. Looks like I am sorted for good. Cheers to the InvoiceBhai team for this!",
    name: "Priya Mehta",
    role: "Freelancer",
    city: "Indore",
    initial: "P",
    color: "#128C7E",
  },
  {
    text: "Been using Zoho. Though they have almost everything, they still don't have anything as good as this. Invoicing on WhatsApp — what else could you give a business owner for ease.",
    name: "Amit Sharma",
    role: "Business Owner",
    city: "Lucknow",
    initial: "A",
    color: "#075E54",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#25D366">
          <path d="M7 1l1.545 3.13 3.455.5-2.5 2.435.59 3.435L7 8.885 3.91 10.5l.59-3.435L2 4.63l3.455-.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const card0Ref    = useRef<HTMLDivElement>(null);
  const card1Ref    = useRef<HTMLDivElement>(null);
  const sideQuotes = [QUOTES[0], QUOTES[2]];

  useGSAP(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.fromTo(headerRef.current,
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 85%" } }
    );

    /* Featured card slides in from the left */
    gsap.fromTo(featuredRef.current,
      { x: -60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: featuredRef.current, start: "top 80%" } }
    );

    /* Small cards slide in from the right, staggered */
    [card0Ref, card1Ref].forEach((ref, i) => {
      gsap.fromTo(ref.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.75, ease: "power3.out", delay: i * 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 82%" } }
      );
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <p className="text-green text-xs font-bold tracking-[0.3em] uppercase mb-4">Real businesses</p>
          <h2
            className="font-heading font-extrabold text-ink leading-tight"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            What they said after
            <br />
            their first invoice.
          </h2>
        </div>

        {/* Staggered grid: large dark card + two stacked */}
        <div className="grid md:grid-cols-[1.3fr_1fr] gap-6">

          {/* Featured — dark card, slides from left */}
          <div
            ref={featuredRef}
            className="flex flex-col justify-between rounded-2xl p-8 md:p-10"
            style={{ backgroundColor: "#0D0D0D" }}
          >
            <div>
              <Stars />
              <blockquote
                className="font-heading font-bold text-white-pure mt-6 leading-snug"
                style={{ fontSize: "clamp(1.3rem, 2.6vw, 2rem)" }}
              >
                &ldquo;{QUOTES[1].text}&rdquo;
              </blockquote>
            </div>
            <div className="flex items-center gap-3 mt-10 pt-6 border-t border-white/10">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white-pure font-bold text-sm shrink-0" style={{ backgroundColor: QUOTES[1].color }}>
                {QUOTES[1].initial}
              </div>
              <div>
                <p className="text-white-pure font-semibold text-sm">{QUOTES[1].name}</p>
                <p className="text-white-pure/50 text-xs">{QUOTES[1].role} · {QUOTES[1].city}</p>
              </div>
            </div>
          </div>

          {/* Two smaller cards — slide from right */}
          <div className="flex flex-col gap-6">
            <div ref={card0Ref} className="flex flex-col justify-between rounded-2xl p-7 border border-border flex-1">
              <div>
                <Stars />
                <blockquote className="text-ink-soft text-base leading-relaxed mt-4">
                  &ldquo;{sideQuotes[0].text}&rdquo;
                </blockquote>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white-pure font-bold text-xs shrink-0" style={{ backgroundColor: sideQuotes[0].color }}>
                  {sideQuotes[0].initial}
                </div>
                <div>
                  <p className="text-ink font-semibold text-sm">{sideQuotes[0].name}</p>
                  <p className="text-ink-muted text-xs">{sideQuotes[0].role} · {sideQuotes[0].city}</p>
                </div>
              </div>
            </div>
            <div ref={card1Ref} className="flex flex-col justify-between rounded-2xl p-7 border border-border flex-1">
              <div>
                <Stars />
                <blockquote className="text-ink-soft text-base leading-relaxed mt-4">
                  &ldquo;{sideQuotes[1].text}&rdquo;
                </blockquote>
              </div>
              <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white-pure font-bold text-xs shrink-0" style={{ backgroundColor: sideQuotes[1].color }}>
                  {sideQuotes[1].initial}
                </div>
                <div>
                  <p className="text-ink font-semibold text-sm">{sideQuotes[1].name}</p>
                  <p className="text-ink-muted text-xs">{sideQuotes[1].role} · {sideQuotes[1].city}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
