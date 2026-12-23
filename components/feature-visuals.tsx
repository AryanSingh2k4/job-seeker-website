"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CircleAlert,
  CloudOff,
  FileText,
  Lock,
  MousePointer2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const inboxJobs = [
  { company: "Northwind", role: "Senior Frontend Engineer", score: 91, tone: "success" },
  { company: "Halcyon", role: "ML Platform Engineer", score: 84, tone: "accent" },
  { company: "Fieldnote", role: "Staff Software Engineer", score: 88, tone: "success" },
  { company: "Cinder", role: "Product Designer", score: 67, tone: "faint" },
];

export function InboxVisual() {
  return (
    <div className="relative mt-7 overflow-hidden rounded-xl border border-line bg-[#181a20]">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="mono text-[8px] uppercase tracking-[0.16em] text-faint">Inbox</span>
          <span className="rounded-full bg-white/6 px-1.5 py-0.5 text-[8px] text-muted">48</span>
        </div>
        <div className="flex items-center gap-1">
          {["All", "Strong", "Remote"].map((filter, index) => (
            <span
              key={filter}
              className={`rounded-full px-2 py-0.5 text-[8px] ${
                index === 0 ? "bg-clay/15 text-clay" : "text-faint"
              }`}
            >
              {filter}
            </span>
          ))}
        </div>
      </div>
      <div className="divide-y divide-line">
        {inboxJobs.map((job, index) => (
          <motion.div
            key={job.role}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 * index, duration: 0.4 }}
            className="group/row flex items-center gap-2.5 px-3 py-2.5 transition-colors hover:bg-white/[0.03]"
          >
            <span className="grid h-7 w-7 place-items-center rounded-md border border-line bg-white/[0.04] text-[9px] font-semibold text-muted">
              {job.company.slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[10.5px] text-ink">{job.role}</div>
              <div className="mt-0.5 flex items-center gap-1.5 text-[8px] text-faint">
                <span>{job.company}</span>
                <span className="h-0.5 w-0.5 rounded-full bg-faint/50" />
                <span>Remote</span>
              </div>
            </div>
            <div className="hidden items-center gap-1 sm:flex">
              <Check className="h-2.5 w-2.5 text-success/70" />
              <span className="text-[8px] text-faint">tailored</span>
            </div>
            <span
              className={`mono rounded-full border px-1.5 py-0.5 text-[8px] ${
                job.tone === "success"
                  ? "border-success/25 bg-success/10 text-success"
                  : job.tone === "accent"
                    ? "border-warning/25 bg-warning/10 text-warning"
                    : "border-line bg-white/[0.03] text-faint"
              }`}
            >
              {job.score}
            </span>
          </motion.div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#181a20] to-transparent" />
    </div>
  );
}

export function ScoreVisual() {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="mt-7 flex items-center gap-5">
      <div className="relative grid h-[116px] w-[116px] shrink-0 place-items-center">
        <svg viewBox="0 0 96 96" className="h-full w-full -rotate-90">
          <circle cx="48" cy="48" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="5" />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="url(#feature-score)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: circumference * 0.09 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="feature-score" x1="0" y1="0" x2="96" y2="96">
              <stop stopColor="#e0b45c" />
              <stop offset="1" stopColor="#74c493" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute text-center">
          <div className="font-display text-[34px] leading-none">91</div>
          <div className="mono mt-0.5 text-[7px] uppercase tracking-[0.16em] text-faint">match</div>
        </div>
      </div>
      <div className="min-w-0 flex-1 space-y-2.5">
        {[
          ["Skills", 96],
          ["Seniority", 94],
          ["Domain", 88],
          ["Location", 100],
        ].map(([label, value], index) => (
          <div key={label}>
            <div className="mb-1 flex items-center justify-between text-[8.5px]">
              <span className="text-muted">{label}</span>
              <span className="mono text-faint">{value}</span>
            </div>
            <div className="h-0.5 overflow-hidden rounded-full bg-white/8">
              <motion.div
                className="h-full rounded-full bg-warning/80"
                initial={{ width: 0 }}
                whileInView={{ width: `${value}%` }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index, duration: 0.6 }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TruthVisual() {
  return (
    <div className="relative mt-7 rounded-xl border border-line bg-[#181a20] p-3">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <div className="flex items-center gap-1.5">
          <FileText className="h-3 w-3 text-clay" />
          <span className="text-[9px] text-muted">tailored-resume.pdf</span>
        </div>
        <span className="flex items-center gap-1 rounded-full border border-success/20 bg-success/10 px-1.5 py-0.5 text-[7.5px] text-success">
          <ShieldCheck className="h-2 w-2" />
          checked
        </span>
      </div>
      <div className="mt-2.5 space-y-2">
        <div className="flex items-start gap-2 rounded-md border border-success/15 bg-success/[0.045] px-2 py-1.5">
          <Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-success" />
          <div>
            <div className="text-[8.5px] leading-relaxed text-muted">
              Built the design system behind four products.
            </div>
            <div className="mono mt-0.5 text-[7px] text-success/70">source: profile · experience[0]</div>
          </div>
        </div>
        <div className="flex items-start gap-2 rounded-md border border-warning/15 bg-warning/[0.04] px-2 py-1.5">
          <Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-warning" />
          <div>
            <div className="text-[8.5px] leading-relaxed text-muted">
              Led the Next.js migration for 2.1M users.
            </div>
            <div className="mono mt-0.5 text-[7px] text-warning/70">source: profile · experience[1]</div>
          </div>
        </div>
        <div className="group/reject relative flex items-start gap-2 rounded-md border border-red-400/15 bg-red-400/[0.04] px-2 py-1.5">
          <CircleAlert className="mt-0.5 h-2.5 w-2.5 shrink-0 text-[#e0866f]" />
          <div>
            <div className="text-[8.5px] leading-relaxed text-muted line-through decoration-[#e0866f]/60">
              Expert in Rust and distributed systems.
            </div>
            <div className="mono mt-0.5 text-[7px] text-[#e0866f]/80">not found in profile — removed</div>
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 text-[8px] text-faint">
        <Sparkles className="h-2.5 w-2.5 text-clay" />
        3 claims verified · 1 softened · 0 invented
      </div>
    </div>
  );
}

export function SubmitVisual() {
  return (
    <div className="relative mt-7 overflow-hidden rounded-xl border border-line bg-[#181a20] p-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full border border-line bg-white/[0.04]">
            <Lock className="h-3 w-3 text-warning" />
          </span>
          <div>
            <div className="text-[10px] text-ink">Auto-submit</div>
            <div className="text-[8px] text-faint">Not available. Not ever.</div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div
            className="relative h-5 w-9 cursor-not-allowed rounded-full border border-line bg-white/[0.04]"
            aria-hidden="true"
          >
            <span className="absolute left-0.5 top-0.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-faint/70">
              <Lock className="h-2 w-2 text-[#181a20]" />
            </span>
            <span className="mono absolute inset-y-0 right-1.5 grid place-items-center text-[6px] uppercase tracking-[0.08em] text-faint">
              off
            </span>
          </div>
          <span className="mono text-[6px] uppercase tracking-[0.14em] text-faint">locked</span>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-warning/20 bg-warning/[0.055] p-2.5">
        <div className="flex items-start gap-2">
          <span className="relative mt-0.5 flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warning opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-warning" />
          </span>
          <div>
            <div className="text-[9.5px] font-semibold text-warning">Paused for review</div>
            <div className="mt-0.5 text-[8px] leading-relaxed text-warning/70">
              The application is filled. Read it, change it, or close the tab.
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-3">
        <div className="flex h-8 items-center justify-center gap-1.5 rounded-md border border-warning/30 bg-warning/[0.08] text-[9px] font-semibold text-warning">
          <Lock className="h-2.5 w-2.5" />
          Submit application
        </div>
        <motion.div
          className="absolute -right-2 -top-3"
          animate={{ x: [0, -6, 0], y: [0, 4, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <MousePointer2 className="h-4 w-4 fill-ink text-ink" />
        </motion.div>
        <div className="mt-1.5 text-center text-[7.5px] text-faint">only you can press this</div>
      </div>
    </div>
  );
}

export function LocalVisual() {
  return (
    <div className="relative mt-6 flex h-[190px] items-center justify-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg-fine opacity-30" />
      <div className="relative grid h-28 w-28 place-items-center">
        <div className="absolute inset-0 rounded-full border border-line" />
        <div className="absolute inset-4 rounded-full border border-line/80" />
        <motion.div
          className="absolute inset-0 rounded-full border border-dashed border-success/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-success/25 bg-success/10">
          <Lock className="h-5 w-5 text-success" />
        </div>
      </div>
      {[
        { label: "profile.db", className: "left-2 top-6" },
        { label: "resume.pdf", className: "right-2 top-10" },
        { label: "browser profile", className: "left-4 bottom-5" },
        { label: "applications", className: "right-4 bottom-4" },
      ].map((node, index) => (
        <motion.span
          key={node.label}
          className={`mono absolute rounded-full border border-line bg-[#1a1d23] px-2 py-1 text-[7.5px] text-faint ${node.className}`}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
        >
          {node.label}
        </motion.span>
      ))}
      <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-success/20 bg-success/[0.06] px-2.5 py-1 text-[8px] text-success">
        <CloudOff className="h-2.5 w-2.5" />
        no sync · no telemetry
      </div>
    </div>
  );
}

export function InterruptVisual() {
  return (
    <div className="relative mt-7 overflow-hidden rounded-xl border border-line bg-[#181a20] p-3">
      <div className="flex items-center justify-between border-b border-line pb-2">
        <span className="mono text-[8px] uppercase tracking-[0.16em] text-faint">automation browser</span>
        <span className="flex items-center gap-1 text-[8px] text-warning">
          <span className="h-1 w-1 rounded-full bg-warning" />
          paused
        </span>
      </div>
      <div className="mt-2.5 rounded-lg border border-dashed border-warning/25 bg-white/[0.02] p-3 text-center">
        <div className="mx-auto grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.03]">
          <ShieldCheck className="h-4 w-4 text-warning" />
        </div>
        <div className="mt-2 text-[9.5px] font-medium text-ink">Human check required</div>
        <div className="mt-0.5 text-[8px] leading-relaxed text-faint">
          A challenge appeared. Solve it in the visible browser, or the run closes cleanly.
        </div>
        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="rounded-full border border-warning/30 bg-warning/10 px-2 py-1 text-[8px] text-warning">
            Continue in browser
          </span>
          <span className="rounded-full border border-line px-2 py-1 text-[8px] text-faint">Abort run</span>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-[8px] text-faint">
        <span>It will not guess.</span>
        <span className="mono">timeout 5:00</span>
      </div>
    </div>
  );
}