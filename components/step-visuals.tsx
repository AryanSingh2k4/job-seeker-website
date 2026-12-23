"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Lock, ScanSearch, ShieldCheck } from "lucide-react";
import { sources } from "@/lib/content";

export function SourceStrip() {
  const reduce = useReducedMotion();
  const row = [...sources, ...sources, ...sources];

  return (
    <section className="relative border-y border-line bg-bg-soft/60">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:gap-10 sm:px-8 sm:py-9">
        <div className="flex shrink-0 items-center gap-2.5">
          <ScanSearch className="h-3.5 w-3.5 text-clay" />
          <span className="mono text-[10px] uppercase tracking-[0.16em] text-faint">
            Reads the boards you already use
          </span>
        </div>
        <div className="mask-fade-x min-w-0 flex-1 overflow-hidden">
          <div
            className="marquee-track flex w-max items-center gap-8"
            style={reduce ? undefined : { animation: "marquee 38s linear infinite" }}
          >
            {row.map((source, index) => (
              <div key={`${source}-${index}`} className="flex items-center gap-8">
                <span className="font-display text-[24px] tracking-[-0.02em] text-muted/80 transition-colors hover:text-ink">
                  {source}
                </span>
                <span className="h-1 w-1 rotate-45 bg-clay/40" />
              </div>
            ))}
          </div>
        </div>
        <div className="hidden shrink-0 items-center gap-1.5 text-[10px] text-faint xl:flex">
          <Lock className="h-3 w-3" />
          public boards only
        </div>
      </div>
    </section>
  );
}

function SweepVisual() {
  return (
    <div className="relative flex h-full flex-col justify-center p-6 sm:p-8">
      <div className="mb-3 flex items-center justify-between">
        <span className="mono text-[9px] uppercase tracking-[0.18em] text-faint">Sweep · 08:12</span>
        <span className="flex items-center gap-1.5 text-[9px] text-success">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          running
        </span>
      </div>
      <div className="space-y-2">
        {[
          { board: "Greenhouse", count: 31, tone: "bg-warning" },
          { board: "Lever", count: 12, tone: "bg-clay" },
          { board: "Ashby", count: 9, tone: "bg-success" },
          { board: "Workday", count: 6, tone: "bg-danger" },
        ].map((item, index) => (
          <motion.div
            key={item.board}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * index, duration: 0.45 }}
            className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.025] px-3 py-2.5"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${item.tone}`} />
            <span className="flex-1 text-[11px] text-muted">{item.board}</span>
            <div className="h-1 w-20 overflow-hidden rounded-full bg-white/7">
              <div
                className="h-full rounded-full bg-gradient-to-r from-clay to-warning"
                style={{ width: `${item.count * 2.6}%` }}
              />
            </div>
            <span className="mono w-6 text-right text-[9px] text-faint">{item.count}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="mt-3 rounded-xl border border-dashed border-success/25 bg-success/[0.05] px-3 py-2.5"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        <div className="flex items-center justify-between text-[10px]">
          <span className="text-success">Deduped and filed</span>
          <span className="mono text-[9px] text-success/70">48 roles</span>
        </div>
      </motion.div>
      <div className="mt-4 flex items-center gap-2 text-[10px] text-faint">
        <ScanSearch className="h-3 w-3 text-clay" />
        Next sweep in 4m 51s · 18 / 50 companies today
      </div>
    </div>
  );
}

function ScoreVisual() {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative flex h-full flex-col justify-center p-6 sm:p-8">
      <div className="mb-2 flex items-center justify-between">
        <span className="mono text-[9px] uppercase tracking-[0.18em] text-faint">Score breakdown</span>
        <span className="rounded-full border border-success/25 bg-success/10 px-2 py-0.5 text-[9px] text-success">strong</span>
      </div>
      <div className="flex items-center gap-5">
        <div className="relative grid h-[132px] w-[132px] shrink-0 place-items-center">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="5" />
            <motion.circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#e0b45c"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset: circumference * (1 - 0.91) }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="absolute text-center">
            <div className="font-display text-[42px] leading-none tracking-[-0.04em]">91</div>
            <div className="mono mt-1 text-[8px] uppercase tracking-[0.16em] text-faint">match</div>
          </div>
        </div>
        <div className="min-w-0 flex-1 space-y-3">
          {[
            ["Skills", 96],
            ["Seniority", 94],
            ["Domain", 88],
            ["Location", 100],
          ].map(([label, value], index) => (
            <div key={label}>
              <div className="mb-1 flex items-center justify-between text-[9px]">
                <span className="text-muted">{label}</span>
                <span className="mono text-faint">{value}</span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/7">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-clay to-warning"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${value}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + 0.09 * index, duration: 0.7 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {["TypeScript", "React", "Design systems", "Next.js"].map((skill) => (
          <span key={skill} className="rounded-full border border-line bg-white/[0.03] px-2 py-1 text-[9px] text-muted">
            {skill}
          </span>
        ))}
        <span className="rounded-full border border-dashed border-line px-2 py-1 text-[9px] text-faint">GraphQL</span>
      </div>
      <p className="mt-4 text-[10px] leading-relaxed text-faint">
        Every score opens up. No black box, no mystery ranking.
      </p>
    </div>
  );
}

function TailorVisual() {
  return (
    <div className="relative flex h-full items-center justify-center p-6 sm:p-8">
      <div className="relative w-full max-w-[300px] rotate-[-1.5deg] rounded-lg border border-white/10 bg-[#f1f1f3] p-4 text-[#15171b] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-display text-[20px] leading-none">Ada Lovelace</div>
            <div className="mt-0.5 text-[7px] tracking-wide text-[#6b6b70]">Senior Frontend Engineer</div>
          </div>
          <div className="rounded-full border border-[rgba(20,20,20,0.12)] px-1.5 py-0.5 text-[6px] uppercase tracking-[0.12em] text-[#6b6b70]">
            tailored
          </div>
        </div>
        <div className="my-2.5 h-px bg-[rgba(20,20,20,0.12)]" />
        <div className="space-y-1.5">
          {[
            "Built the design system behind 4 products used by 2.1M people.",
            "Led the Next.js migration; cut first paint by 38%.",
            "Mentored 6 engineers across two teams.",
          ].map((line, index) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, y: 5 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 * index, duration: 0.4 }}
              className="flex items-start gap-1.5"
            >
              <Check className="mt-[1px] h-2 w-2 shrink-0 text-[#4f9a70]" />
              <span className="text-[7px] leading-[1.5] text-[#15171b]/75">{line}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-2.5 border-t border-[rgba(20,20,20,0.12)] pt-2">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[6px] uppercase tracking-[0.12em] text-[#6b6b70]">Fact-check</span>
            <span className="flex items-center gap-1 text-[6px] text-[#4f9a70]">
              <ShieldCheck className="h-2 w-2" />
              all traceable
            </span>
          </div>
          <div className="space-y-1">
            <div className="rounded bg-[#74c493]/10 px-1.5 py-1 text-[6px] text-[#4f9a70]">3 claims verified</div>
            <div className="rounded bg-warning/15 px-1.5 py-1 text-[6px] text-[#946a10]">1 claim softened for accuracy</div>
          </div>
        </div>
      </div>
      <div className="absolute -right-2 top-4 hidden rotate-3 rounded-md border border-success/30 bg-[#1a1d23] px-2 py-1 text-[8px] text-success shadow-lg sm:block">
        verified against profile
      </div>
    </div>
  );
}

function ReviewVisual() {
  return (
    <div className="relative flex h-full flex-col justify-center p-6 sm:p-8">
      <div className="rounded-xl border border-line bg-[#15171b] p-3">
        <div className="flex items-center justify-between border-b border-line pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/70" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/70" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/70" />
          </div>
          <span className="mono text-[8px] text-faint">greenhouse · application</span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-warning/25 bg-warning/10 px-2.5 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-warning" />
          <div>
            <div className="text-[10px] font-semibold text-warning">Paused for review</div>
            <div className="text-[8px] text-warning/70">Filled, checked, waiting for you.</div>
          </div>
        </div>
        <div className="mt-2.5 space-y-1.5">
          {[
            ["Name", "Ada Lovelace"],
            ["Resume", "tailored.pdf"],
            ["Work auth", "needs your answer"],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between rounded-md border border-line bg-white/[0.025] px-2.5 py-1.5">
              <span className="text-[8px] uppercase tracking-wide text-faint">{label}</span>
              <span className={`text-[9px] ${value.startsWith("needs") ? "text-warning" : "text-muted"}`}>{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-9 items-center justify-center gap-1.5 rounded-md border border-accent/30 bg-accent/[0.08] text-[10px] font-semibold text-warning">
          <Lock className="h-3 w-3" />
          Submit stays disabled — it's yours
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-faint">
        <span className="h-px w-6 bg-line" />
        no auto-submit, by design
        <span className="h-px w-6 bg-line" />
      </div>
    </div>
  );
}

const visuals = {
  0: SweepVisual,
  1: ScoreVisual,
  2: TailorVisual,
  3: ReviewVisual,
};

export function StepVisual({ index }: { index: number }) {
  const Visual = visuals[index as keyof typeof visuals];
  return <Visual />;
}