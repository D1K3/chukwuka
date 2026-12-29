import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

import "@/styles/tokens.css";
import "@/styles/globals.css";
import styles from "./layout.module.css";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || undefined;

export const metadata: Metadata = {
  ...(configuredSiteUrl ? { metadataBase: new URL(configuredSiteUrl) } : {}),
  title: {
    default: "Chukwuka",
    template: "%s | Chukwuka",
  },
  description:
    "Independent cybersecurity researcher portfolio covering controlled investigations, practical learning and documented technical work.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Chukwuka",
    description: "Independent cybersecurity research, controlled investigations and technical learning.",
    siteName: "Chukwuka",
  },
  twitter: {
    card: "summary",
    title: "Chukwuka",
    description: "Independent cybersecurity research, controlled investigations and technical learning.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111110",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <div className={styles.shell}>
          <SiteHeader />
          <main className={styles.main} id="main-content">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
