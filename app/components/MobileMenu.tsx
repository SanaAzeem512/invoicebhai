"use client";

import { useState } from "react";
import Link from "next/link";

interface NavLink {
  label: string;
  href: string;
}

export default function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 text-ink-muted hover:text-ink-secondary transition-colors"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
      >
        {open ? (
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="4" y1="4" x2="16" y2="16" />
            <line x1="16" y1="4" x2="4" y2="16" />
          </svg>
        ) : (
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="3" y1="6" x2="17" y2="6" />
            <line x1="3" y1="10" x2="17" y2="10" />
            <line x1="3" y1="14" x2="17" y2="14" />
          </svg>
        )}
      </button>

      {open && (
        <div className="absolute top-[72px] inset-x-0 bg-surface border-b border-white/[0.06] px-4 py-3 flex flex-col gap-1 backdrop-blur-[20px]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2.5 px-3 text-[14px] text-ink-muted hover:text-ink-secondary hover:bg-surface-raised rounded transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="border-t border-white/[0.05] mt-2 pt-3 flex flex-col gap-2">
            <Link
              href="/login"
              className="py-2.5 px-3 text-[14px] text-ink-muted hover:text-ink-secondary rounded transition-colors"
              onClick={() => setOpen(false)}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="py-2.5 px-3 text-[13px] font-medium bg-accent text-white rounded text-center hover:brightness-110 transition-all"
              onClick={() => setOpen(false)}
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
