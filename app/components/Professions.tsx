"use client";

import { motion } from "motion/react";
import FadeUp from "./FadeUp";

const row1 = [
  { name: "Freelancers", icon: "💻" },
  { name: "Consultants", icon: "🧠" },
  { name: "Designers", icon: "🎨" },
  { name: "Developers", icon: "⚡" },
  { name: "Photographers", icon: "📷" },
  { name: "Videographers", icon: "🎬" },
  { name: "Writers", icon: "✍️" },
  { name: "Accountants", icon: "📊" },
  { name: "Lawyers", icon: "⚖️" },
  { name: "Architects", icon: "🏗️" },
  { name: "Interior Designers", icon: "🛋️" },
  { name: "Event Planners", icon: "🎉" },
];

const row2 = [
  { name: "Doctors", icon: "🩺" },
  { name: "Therapists", icon: "🧘" },
  { name: "Coaches", icon: "🏆" },
  { name: "Tutors", icon: "📚" },
  { name: "Plumbers", icon: "🔧" },
  { name: "Electricians", icon: "⚡" },
  { name: "Contractors", icon: "🏠" },
  { name: "Caterers", icon: "🍽️" },
  { name: "IT Consultants", icon: "🖥️" },
  { name: "Marketing Agencies", icon: "📣" },
  { name: "CA / Tax Advisors", icon: "🧾" },
  { name: "Exporters & Importers", icon: "📦" },
];

function ProfessionPill({ icon, name }: { icon: string; name: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04, borderColor: "rgba(94,106,210,0.3)" }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className="flex items-center gap-2.5 px-4 py-2.5 rounded-full whitespace-nowrap shrink-0 cursor-default"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <span className="text-[15px] leading-none">{icon}</span>
      <span className="text-[13px] text-ink-muted tracking-[-0.011em] font-medium">{name}</span>
    </motion.div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: typeof row1; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-1">
      <div
        className="absolute left-0 top-0 bottom-0 w-32 pointer-events-none z-10"
        style={{ background: "linear-gradient(90deg, var(--color-page-bg) 0%, transparent 100%)" }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-32 pointer-events-none z-10"
        style={{ background: "linear-gradient(270deg, var(--color-page-bg) 0%, transparent 100%)" }}
      />
      <motion.div
        className="flex gap-3"
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{ duration: reverse ? 25 : 30, ease: "linear", repeat: Infinity }}
        style={{ width: "max-content" }}
      >
        {doubled.map((item, i) => (
          <ProfessionPill key={`${item.name}-${i}`} icon={item.icon} name={item.name} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Professions() {
  return (
    <section
      className="py-16 sm:py-20 overflow-hidden"
      style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="max-w-[1200px] mx-auto px-6 mb-10">
        <FadeUp className="text-center">
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-3">
            Who it&apos;s for
          </p>
          <h2 className="text-[30px] sm:text-[36px] font-semibold text-ink tracking-[-0.022em] leading-[1.1]">
            Professions we serve
          </h2>
        </FadeUp>
      </div>

      <div className="flex flex-col gap-3.5">
        <MarqueeRow items={row1} />
        <MarqueeRow items={row2} reverse />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 mt-8 flex items-center justify-center gap-3">
        <div className="h-px flex-1 max-w-[120px]" style={{ background: "rgba(255,255,255,0.06)" }} />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-[13px] text-ink-faint tracking-[-0.011em] text-center"
        >
          And 30+ more professions · Works in any language
        </motion.p>
        <div className="h-px flex-1 max-w-[120px]" style={{ background: "rgba(255,255,255,0.06)" }} />
      </div>
    </section>
  );
}
