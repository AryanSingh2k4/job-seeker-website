import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/content";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/anthropic-serif-roman.woff2", weight: "400", style: "normal" },
    { path: "./fonts/anthropic-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-anthropic",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JobSeeker — Apply with proof.",
    template: "%s — JobSeeker",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "JobSeeker" }],
  keywords: [
    "job search",
    "job application",
    "resume tailoring",
    "job matcher",
    "local-first",
    "desktop app",
    "Tauri",
    "privacy",
  ],
  openGraph: {
    title: "JobSeeker — Apply with proof.",
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "JobSeeker — Apply with proof.",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#16181f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${jetbrains.variable}`}>
      <body className="min-h-screen bg-bg text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[12px] focus:font-semibold focus:text-bg"
        >
          Skip to content
        </a>
        <div className="grain" aria-hidden="true" />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}