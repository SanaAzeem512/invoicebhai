import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "./providers/SmoothScroll";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "InvoiceBhai — GST Invoices via WhatsApp",
  description:
    "Generate professional GST invoices in seconds, right from WhatsApp. No app download. No complicated forms. Just chat.",
  openGraph: {
    title: "InvoiceBhai — GST Invoices via WhatsApp",
    description:
      "Generate professional GST invoices in seconds, right from WhatsApp. No app. No forms. Just chat.",
    type: "website",
    locale: "en_IN",
    siteName: "InvoiceBhai",
  },
  twitter: {
    card: "summary_large_image",
    title: "InvoiceBhai — GST Invoices via WhatsApp",
    description:
      "Generate professional GST invoices in seconds, right from WhatsApp. No app. No forms. Just chat.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
