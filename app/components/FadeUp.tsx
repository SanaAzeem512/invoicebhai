"use client";

import { motion, useReducedMotion } from "motion/react";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: keyof typeof motion;
}

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function FadeUp({
  children,
  delay = 0,
  duration = 0.5,
  className,
}: FadeUpProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
