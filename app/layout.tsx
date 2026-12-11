import type { Metadata, Viewport } from "next";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/layout/Providers";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { fraunces, interTight, spaceMono } from "@/lib/fonts";
import { organizationJsonLd } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ThePinklickMedia — Social Media & Content Agency",
    template: `%s | ${site.name}`,
  },
  description:
    "Social content, reels and paid ads that turn attention into customers. Fast, AI-powered production for brands worldwide.",
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${interTight.variable} ${spaceMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint so scroll-reveal styles only apply when they can run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body id="top" className="overflow-x-clip">
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
          <CustomCursor />
        </Providers>
        <RevealObserver />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
