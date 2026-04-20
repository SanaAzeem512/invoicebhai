"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { raw: "30+", label: "Professions Served" },
  { value: 99.8, suffix: "%", label: "AI Accuracy", decimal: true },
  { raw: "<60s", label: "Per Invoice" },
  { raw: "SOC-2", label: "Security" },
  { value: 0, suffix: "", label: "Apps to Download" },
];

function useCountUp(target: number, decimal = false, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1600;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, target);
      setCount(decimal ? Math.round(current * 10) / 10 : Math.floor(current));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [active, target, decimal]);

  return count;
}

function StatItem({
  stat,
  active,
}: {
  stat: (typeof STATS)[number];
  active: boolean;
}) {
  const count = useCountUp(
    "value" in stat ? (stat.value ?? 0) : 0,
    "decimal" in stat ? Boolean(stat.decimal) : false,
    active && "value" in stat
  );

  const display = "raw" in stat
    ? stat.raw
    : `${count}${"suffix" in stat ? stat.suffix : ""}`;

  return (
    <div className="flex flex-col items-center gap-1 px-6">
      <span
        className="font-heading font-bold text-white-pure tabular-nums"
        style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
      >
        {display}
      </span>
      <span className="text-white-pure/60 text-sm font-medium tracking-wide uppercase text-center">
        {stat.label}
      </span>
    </div>
  );
}

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="py-12 bg-green-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap justify-center items-center gap-y-8 divide-x divide-white-pure/20">
          {STATS.map((stat, i) => (
            <StatItem key={i} stat={stat} active={active} />
          ))}
        </div>
      </div>
    </div>
  );
}
