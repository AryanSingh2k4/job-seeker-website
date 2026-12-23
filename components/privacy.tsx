"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CloudOff, Database, FolderLock, HardDrive, Lock, ShieldCheck, Trash2 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const localThings = [
  { icon: Database, label: "Profile + resume", detail: "autojob.db" },
  { icon: FolderLock, label: "Browser session", detail: "browser-profile/" },
  { icon: HardDrive, label: "Artifacts", detail: "output/ · PDFs" },
  { icon: ShieldCheck, label: "Run history", detail: "audit_logs" },
];

export function Privacy() {
  const [blocked, setBlocked] = useState(false);

  return (
    <section id="privacy" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-[28rem] w-[28rem] translate-x-1/3 rounded-full bg-[#74c493]/10 blur-[110px]" />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <div>
            <Reveal>
              <div className="eyebrow flex items-center gap-2.5">
                <span className="h-px w-8 bg-clay/70" />
                Privacy, by construction
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-[clamp(2.8rem,5.4vw,4.9rem)]">
                Your career is
                <br />
                not <span className="italic text-warm">training data.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-[520px] text-[15.5px] leading-[1.7] text-muted">
                No account. No cloud sync. No analytics SDK counting your
                clicks. JobSeeker is a local sidecar and a local database — the
                kind of software you can copy to a USB stick, or delete with a
                single folder.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 grid max-w-[520px] gap-3 sm:grid-cols-3">
                {[
                  ["No account", "Nothing to sign up for."],
                  ["No telemetry", "Nothing phones home."],
                  ["No lock-in", "Take the folder with you."],
                ].map(([title, detail]) => (
                  <div key={title} className="rounded-xl border border-line bg-white/[0.02] p-3.5">
                    <div className="text-[12px] font-semibold text-ink">{title}</div>
                    <div className="mt-1 text-[10.5px] leading-relaxed text-faint">{detail}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setBlocked(true)}
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[11px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  <CloudOff className="h-3.5 w-3.5 text-warning" />
                  Try to sync my data
                  <span className="text-faint transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                </button>
                <motion.div
                  initial={false}
                  animate={blocked ? { opacity: 1, y: 0, height: "auto" } : { opacity: 0, y: -4, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-success/20 bg-success/[0.06] px-3 py-2 text-[10px] text-success">
                    <Check />
                    No destination configured. That's the point.
                  </div>
                </motion.div>
              </div>
            </Reveal>
          </div>

          {/* local vault */}
          <Reveal delay={0.15}>
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[36px] bg-[#cbb79a]/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-line bg-[#1e2127] p-6 sm:p-8">
                <div className="pointer-events-none absolute inset-0 grid-bg-fine opacity-30" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="grid h-8 w-8 place-items-center rounded-lg border border-success/25 bg-success/10">
                        <Lock className="h-4 w-4 text-success" />
                      </div>
                      <div>
                        <div className="text-[12px] font-semibold">This device</div>
                        <div className="mono text-[8px] uppercase tracking-[0.14em] text-faint">
                          ~/JobSeeker/data
                        </div>
                      </div>
                    </div>
                    <span className="flex items-center gap-1.5 rounded-full border border-success/20 bg-success/[0.07] px-2.5 py-1 text-[8.5px] text-success">
                      <span className="h-1 w-1 rounded-full bg-success" />
                      local only
                    </span>
                  </div>

                  <div className="mt-6 space-y-2">
                    {localThings.map((thing, index) => (
                      <motion.div
                        key={thing.label}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.06 * index, duration: 0.4 }}
                        className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.025] px-3.5 py-3"
                      >
                        <thing.icon className="h-3.5 w-3.5 text-muted" />
                        <span className="flex-1 text-[11px] text-muted">{thing.label}</span>
                        <span className="mono text-[8px] text-faint">{thing.detail}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="relative mt-6 flex items-center justify-between rounded-xl border border-dashed border-line px-3.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <CloudOff className="h-3.5 w-3.5 text-faint" />
                      <span className="text-[11px] text-faint line-through decoration-faint/50">
                        Cloud sync
                      </span>
                    </div>
                    <span className="mono rounded-full border border-line px-2 py-0.5 text-[8px] uppercase tracking-[0.12em] text-faint">
                      not built
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-[9px] text-faint">
                    <ShieldCheck className="h-3 w-3 text-success" />
                    The only outbound calls are the boards you crawl and the model you choose.
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-3 -right-3 hidden rounded-xl border border-line bg-[#1e2127] px-3 py-2 shadow-xl sm:block">
                <div className="flex items-center gap-1.5">
                  <Trash2 className="h-3 w-3 text-danger" />
                  <span className="text-[9.5px] text-muted">Delete the folder. It's gone.</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
      <path d="M3 8.5 6.2 11.5 13 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}