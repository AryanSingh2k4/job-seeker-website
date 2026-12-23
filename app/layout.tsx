import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/content";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/petrona.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-petrona",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "./fonts/figtree.woff2", weight: "300 900", style: "normal" },
    { path: "./fonts/figtree-italic.woff2", weight: "300 900", style: "italic" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

const mono = localFont({
  src: [{ path: "./fonts/jetbrains-mono.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JobSeeker | Apply with proof.",
    template: "%s | JobSeeker",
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
    title: "JobSeeker | Apply with proof.",
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "JobSeeker | Apply with proof.",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#15171b",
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
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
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
