"use client";

import Link from "next/link";
import { motion } from "motion/react";
import FadeUp from "./FadeUp";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how-it-works" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Contact us", href: "/contact" },
    { label: "FAQ", href: "/faq" },
  ],
  Legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Refund & Cancellation", href: "/refund" },
    { label: "User Agreement", href: "/user-agreement" },
    { label: "Data Deletion", href: "/data-deletion" },
    { label: "Acceptable Use", href: "/acceptable-use" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "DPDP Notice", href: "/dpdp" },
    { label: "Grievance", href: "/grievance" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Shipping & Delivery", href: "/shipping" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <FadeUp className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <motion.div
                whileHover={{ scale: 1.08, rotate: 3 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="w-[26px] h-[26px] rounded-[5px] flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
                  boxShadow: "0 2px 8px -2px rgba(37,211,102,0.4)",
                }}
              >
                <span className="text-white text-[9px] font-bold tracking-tight">IB</span>
              </motion.div>
              <span className="font-semibold text-ink text-[14px] tracking-[-0.012em]">
                InvoiceBhai
              </span>
            </div>
            <p className="text-[13px] text-ink-muted leading-[1.6] tracking-[-0.011em] max-w-[200px] mb-5">
              AI-powered invoice generation via WhatsApp. Built for Indian businesses and freelancers.
            </p>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/918080808080"
              whileHover={{ filter: "brightness(1.12)" }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 text-[12px] font-medium text-white px-3.5 py-2 rounded-md"
              style={{
                background: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
                boxShadow: "0 2px 10px -2px rgba(37,211,102,0.3)",
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Scan to chat on WhatsApp
            </motion.a>
          </FadeUp>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: ci * 0.06,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              className={category === "Legal" ? "col-span-2 md:col-span-2" : ""}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted mb-4">
                {category}
              </p>
              <ul className={category === "Legal" ? "grid grid-cols-2 gap-x-6 gap-y-2.5" : "space-y-2.5"}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[12px] text-ink-faint hover:text-ink-secondary transition-colors duration-150 tracking-[-0.011em]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-[12px] text-ink-faint tracking-[-0.011em]">
            © 2026 InvoiceBhai. All rights reserved. Made in India ❤️
          </p>
          <div className="flex items-center gap-5">
            {[{ label: "Instagram", href: "#" }].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                whileHover={{ y: -2, color: "#8a8f98" }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="text-[12px] text-ink-faint transition-colors duration-150 tracking-[-0.011em]"
                aria-label={s.label}
              >
                {s.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
