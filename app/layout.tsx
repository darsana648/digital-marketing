import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Toast } from "@/components/layout/Toast";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { PageMotion } from "@/components/motion/PageMotion";
import { PlacementsPopup } from "@/components/placements/PlacementsPopup";
import { introScript } from "@/lib/intro";
import { site, siteUrl, whatsappUrl } from "@/lib/site";
import "./globals.css";

const manrope = localFont({ src: "./fonts/manrope-var.woff2", weight: "200 800", variable: "--font-manrope" });
const instrument = localFont({ src: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic", variable: "--font-instrument" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Digital Marketing Courses with Agentic AI | SMEC Digital Academy", template: "%s | SMEC Digital Academy" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: the intro script may add a class before React starts
    <html lang="en" className={`${manrope.variable} ${instrument.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <IntroLoader />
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
