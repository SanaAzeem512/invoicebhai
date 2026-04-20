import Link from "next/link";

const LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "How It Works", href: "#how" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Contact Us", href: "#contact" },
  ],
  Legal: [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Refund Policy", href: "#" },
    { label: "FAQ", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-ink border-t-2 border-green" id="contact">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-16">

        {/* Top row */}
        <div className="grid md:grid-cols-[auto_1fr] gap-12 lg:gap-20 pb-12 border-b border-white-pure/10">

          {/* Brand */}
          <div className="max-w-xs">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="font-heading font-bold text-2xl text-white-pure tracking-tight">
                Invoice<span className="text-green">Bhai</span>
              </span>
            </Link>
            <p className="text-white-pure/40 text-sm leading-relaxed mb-3">
              AI-powered invoice generation via WhatsApp. GST-ready invoices in under 60 seconds.
            </p>
            <p className="text-white-pure/25 text-xs tracking-[0.25em]">
              भाई का भरोसा
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {Object.entries(LINKS).map(([category, links]) => (
              <div key={category}>
                <p className="text-white-pure/40 text-xs font-semibold tracking-widest uppercase mb-4">
                  {category}
                </p>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link
                          href={link.href}
                          className="text-white-pure/60 text-sm hover:text-white-pure transition-colors duration-200"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-white-pure/60 text-sm hover:text-white-pure transition-colors duration-200"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-8">
          <p className="text-white-pure/30 text-xs">
            © 2026 InvoiceBhai. All rights reserved.
          </p>
          <p className="text-white-pure/30 text-xs">
            AI-powered invoicing via WhatsApp
          </p>
        </div>
      </div>
    </footer>
  );
}
