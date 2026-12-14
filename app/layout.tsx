import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Toast } from "@/components/layout/Toast";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { PageMotion } from "@/components/motion/PageMotion";
import { PlacementsPopup } from "@/components/placements/PlacementsPopup";
import { site, siteUrl, whatsappUrl } from "@/lib/site";
import "./globals.css";

const manrope = localFont({ src: "./fonts/manrope-var.woff2", weight: "200 800", variable: "--font-manrope" });
const instrument = localFont({ src: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic", variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Digital Marketing Courses with Agentic AI | SMEC Digital Academy", template: "%s | SMEC Digital Academy" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#0a1a40" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${instrument.variable}`} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
        <a href={whatsappUrl} className="wa-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><Icon name="whatsapp" /></a>
        <Toast />
        <PlacementsPopup />
        <PageMotion />
        <CustomCursor />
      </body>
    </html>
  );
}
