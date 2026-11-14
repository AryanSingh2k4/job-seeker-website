"use client";

import type { PointerEvent } from "react";
import { features } from "@/lib/content";
import {
  InboxVisual,
  InterruptVisual,
  LocalVisual,
  ScoreVisual,
  SubmitVisual,
  TruthVisual,
} from "@/components/feature-visuals";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const visuals: Record<string, () => React.ReactElement> = {
  inbox: InboxVisual,
  score: ScoreVisual,
  truth: TruthVisual,
  submit: SubmitVisual,
  local: LocalVisual,
  interrupt: InterruptVisual,
};

const extras = [
  "Dedupe by fingerprint",
  "Pre-filter noise",
  "Sanitised job data",
  "Audit log",
  "CSV export",
  "Run stats",
  "Daily rate limits",
  "LinkedIn opt-in",
];

function FeatureCard({ feature }: { feature: (typeof features)[number] }) {
  const Visual = visuals[feature.id];

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Reveal className={cn("group", feature.className)}>
      <div
        onPointerMove={onMove}
        className="spotlight relative flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-[#272d3a] p-6 transition-colors duration-500 hover:border-line-strong sm:p-8"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
        <div className="eyebrow">{feature.eyebrow}</div>
        <h3 className="mt-3 font-display text-[clamp(1.6rem,2.2vw,2.05rem)] leading-[1.05] tracking-[-0.03em]">
          {feature.title}
        </h3>
        <p className="mt-3 max-w-[46ch] text-[13.5px] leading-[1.65] text-muted">
          {feature.body}
        </p>
        <div className="mt-auto">
          <Visual />
        </div>
      </div>
    </Reveal>
  );
}

export function Features() {
  return (
    <section id="product" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[720px]">
            <Reveal>
              <div className="eyebrow flex items-center gap-2.5">
                <span className="h-px w-8 bg-amber/60" />
                The product
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-[clamp(2.6rem,5.2vw,4.6rem)]">
                Built like a tool,
                <br />
                not a <span className="italic text-amber">toy.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="max-w-[340px]">
            <p className="text-[14.5px] leading-[1.7] text-muted">
              The parts that matter are boring on purpose: local storage,
              explainable scores, a visible browser, and a stop button that
              actually stops.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-2 rounded-2xl border border-line bg-white/[0.015] px-5 py-4">
            <span className="mono mr-1 text-[9px] uppercase tracking-[0.16em] text-faint">
              Also inside
            </span>
            {extras.map((extra, index) => (
              <span key={extra} className="flex items-center gap-2.5 text-[11px] text-muted">
                {extra}
                {index < extras.length - 1 && <span className="h-0.5 w-0.5 rounded-full bg-faint/50" />}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}