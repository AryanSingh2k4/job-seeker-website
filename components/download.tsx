"use client";

import { ArrowDownToLine, ArrowUpRight, Check, MonitorDown, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { platforms, site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

function WindowsGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M3 5.6 10.4 4.6v6.9H3V5.6Zm8.6-1.1L21 3v8.5h-9.4V4.5ZM3 12.5h7.4v6.9L3 18.4v-5.9Zm8.6 0H21V21l-9.4-1.3v-7.2Z" />
    </svg>
  );
}

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.7 12.7c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.6.9-.8 0-1.9-.9-3.1-.9-1.6 0-3 .9-3.8 2.4-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.4-1-2.4-3.4ZM14.3 5.4c.7-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2-.5 2.7-1.3Z" />
    </svg>
  );
}

function LinuxGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2c-2.1 0-3.4 1.5-3.4 3.7 0 1.3.2 2 .2 3 0 .7-.5 1.2-1.1 2.2C6.5 12.6 5 14.2 5 16.4c0 1.4.7 2.6 1.6 3.3.3.2.4.5.3.8-.1.5.1.9.6.9h9c.5 0 .7-.4.6-.9-.1-.3 0-.6.3-.8.9-.7 1.6-1.9 1.6-3.3 0-2.2-1.5-3.8-2.7-5.5-.6-1-1.1-1.5-1.1-2.2 0-1 .2-1.7.2-3C15.4 3.5 14.1 2 12 2Zm-1.1 3.2c.4 0 .7.4.7.9s-.3.9-.7.9-.7-.4-.7-.9.3-.9.7-.9Zm2.2 0c.4 0 .7.4.7.9s-.3.9-.7.9-.7-.4-.7-.9.3-.9.7-.9Zm-1.1 1.5c.6 0 1.3.5 1.3.9 0 .4-.6.9-1.3.9s-1.3-.5-1.3-.9c0-.4.7-.9 1.3-.9Z" />
    </svg>
  );
}

const glyphs = {
  windows: WindowsGlyph,
  macos: AppleGlyph,
  linux: LinuxGlyph,
};

function detectPlatform(): string | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("mac")) return "macos";
  if (ua.includes("linux") || ua.includes("x11")) return "linux";
  return null;
}

export function Download() {
  const [detected, setDetected] = useState<string | null>(null);

  useEffect(() => {
    setDetected(detectPlatform());
  }, []);

  return (
    <section id="download" className="relative overflow-hidden bg-bg-soft text-ink">
      <div className="pointer-events-none absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-[#74c493]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#cbb79a]/12 blur-[110px]" />

      <div className="relative mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[740px]">
            <Reveal>
              <div className="eyebrow flex items-center gap-2.5 text-muted!">
                <span className="h-px w-8 bg-clay/70" />
                Download
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-[clamp(2.8rem,5.6vw,5rem)]">
                Take it for
                <br />a <span className="italic text-warm">spin.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16} className="max-w-[360px]">
            <p className="text-[14.5px] leading-[1.7] text-muted">
              One desktop app. No account, no browser extension, no server to
              set up. The beta is free and the data folder is yours.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {platforms.map((platform, index) => {
            const Glyph = glyphs[platform.id as keyof typeof glyphs];
            const isWindows = platform.id === "windows";
            const isDetected = detected === platform.id;

            return (
              <Reveal key={platform.id} delay={0.08 + index * 0.08}>
                <div
                  className={cn(
                    "group relative flex min-h-[250px] flex-col overflow-hidden rounded-[22px] border p-6 transition-all duration-500 sm:p-7",
                    isWindows
                      ? "border-line-strong bg-[#262930] text-ink shadow-[0_40px_80px_-50px_rgba(0,0,0,0.9)] hover:-translate-y-1"
                      : "border-line bg-white/[0.025] text-ink hover:-translate-y-1 hover:bg-white/[0.05]"
                  )}
                >
                  {isWindows && (
                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-warning/15 blur-[50px]" />
                  )}
                  <div className="relative flex items-start justify-between">
                    <Glyph className={cn("h-9 w-9", isWindows ? "text-[#edeef0]" : "text-ink")} />
                    <div className="flex flex-col items-end gap-1.5">
                      <span
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.12em]",
                          platform.status === "available"
                            ? "border-[#74c493]/30 bg-[#74c493]/10 text-[#74c493]"
                            : "border-line bg-white/[0.04] text-muted"
                        )}
                      >
                        {platform.status === "available" ? "Available" : "Coming soon"}
                      </span>
                      {isDetected && (
                        <span className="mono text-[7.5px] uppercase tracking-[0.12em] text-warning">
                          your system
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="relative mt-auto pt-10">
                    <h3 className="font-display text-[34px] leading-none tracking-[-0.03em]">
                      {platform.name}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-[11.5px]",
                        isWindows ? "text-[#a3a8b1]" : "text-muted"
                      )}
                    >
                      {platform.meta}
                    </p>

                    {platform.status === "available" && platform.href ? (
                      <a
                        href={platform.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group/action mt-5 inline-flex items-center gap-2 text-[12.5px] font-semibold text-warning"
                      >
                        <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/[0.06] transition-colors group-hover/action:bg-white/[0.12]">
                          <ArrowDownToLine className="h-3.5 w-3.5" />
                        </span>
                        {platform.action}
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5" />
                      </a>
                    ) : (
                      <div className="mt-5 inline-flex items-center gap-2 text-[12px] text-muted">
                        <span className="grid h-7 w-7 place-items-center rounded-full border border-line bg-white/[0.04]">
                          <MonitorDown className="h-3.5 w-3.5" />
                        </span>
                        {platform.action}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white/[0.025] px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] text-muted">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#74c493]" />
                Builds are published on GitHub Releases
              </span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span>Unsigned beta — SmartScreen may ask once</span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span>Checksums ship with each release</span>
            </div>
            <a
              href={site.releases}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold text-clay"
            >
              Open releases
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-3">
          {[
            ["01", "Download", "Grab the Windows beta from Releases."],
            ["02", "Onboard", "Import your resume. Add boards. Pick a pace."],
            ["03", "Run it", "Sweep, score, tailor — then review and submit."],
          ].map(([number, title, body], index) => (
            <Reveal key={number} delay={0.08 + index * 0.06}>
              <div className="flex items-start gap-3">
                <span className="mono text-[10px] text-warning">{number}</span>
                <div>
                  <div className="text-[12.5px] font-semibold">{title}</div>
                  <div className="mt-1 text-[11px] leading-relaxed text-muted">{body}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8 flex items-center gap-2 text-[10px] text-muted">
            <Check className="h-3 w-3 text-[#74c493]" />
            No email required. No account created. The download is the whole signup.
          </div>
        </Reveal>
      </div>
    </section>
  );
}