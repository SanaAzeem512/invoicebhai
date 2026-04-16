"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import MobileMenu from "./MobileMenu";

const links = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(8,9,10,0.88)] backdrop-blur-[20px] border-white/[0.06]"
          : "bg-transparent border-white/[0.04]"
      }`}
    >
      <nav
        className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <motion.div
            whileHover={{ scale: 1.08, rotate: 4 }}
            transition={{ type: "spring", stiffness: 450, damping: 18 }}
            className="w-[26px] h-[26px] rounded-[5px] flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #5e6ad2 0%, #7170ff 100%)",
              boxShadow: "0 2px 8px -2px rgba(94,106,210,0.5)",
            }}
          >
            <span className="text-white text-[9px] font-bold tracking-tight">
              IB
            </span>
          </motion.div>
          <span className="font-semibold text-[14px] tracking-[-0.012em] text-ink/90">
            InvoiceBhai
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] text-ink-muted hover:text-ink-secondary transition-colors duration-150 tracking-[-0.011em]"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-1.5">
          <Link
            href="/login"
            className="text-[13px] text-ink-muted hover:text-ink-secondary px-3 py-1.5 rounded transition-colors duration-150"
          >
            Log in
          </Link>
          <motion.div whileHover={{ filter: "brightness(1.15)" }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/signup"
              className="text-[13px] font-medium bg-accent text-white px-3.5 py-1.5 rounded transition-all duration-150 block"
              style={{
                boxShadow: "0 0 0 1px rgba(94,106,210,0.5)",
              }}
            >
              Get started
            </Link>
          </motion.div>
        </div>

        <MobileMenu links={links} />
      </nav>
    </motion.header>
  );
}
