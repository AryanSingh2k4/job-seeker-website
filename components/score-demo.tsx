"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Info, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { sampleJobs } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

function useAnimatedNumber(target: number, active: boolean) {
  const [value, setValue] = useState(target);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!active || reduce) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const from = 0;
    const duration = 750;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, reduce]);

  return value;
}

function BigRing({ score }: { score: number }) {
  const value = useAnimatedNumber(score, true);
  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative grid h-[168px] w-[168px] place-items-center sm:h-[188px] sm:w-[188px]">
      <svg viewBox="0 0 144 144" className="h-full w-full -rotate-90">
        <circle cx="72" cy="72" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7" />
        <motion.circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke="url(#demo-ring)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="demo-ring" x1="0" y1="0" x2="144" y2="144">
            <stop stopColor="#e0b45c" />
            <stop offset="0.55" stopColor="#cbb79a" />
            <stop offset="1" stopColor="#74c493" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="font-display text-[58px] leading-none tracking-[-0.05em] sm:text-[64px]">{value}</div>
        <div className="mono mt-1 text-[8px] uppercase tracking-[0.2em] text-faint">match score</div>
      </div>
    </div>
  );
}

export function ScoreDemo() {
  const [active, setActive] = useState(0);
  const job = sampleJobs[active];

  return (
    <section className="relative overflow-hidden bg-bg-soft text-ink">
      <div className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#74c493]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#cbb79a]/15 blur-[110px]" />

      <div className="relative mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[780px]">
            <Reveal>
              <div className="eyebrow flex items-center gap-2.5 text-muted!">
                <span className="h-px w-8 bg-clay/70" />
                Try the matcher
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="display mt-5 text-[clamp(2.8rem,5.6vw,5rem)]">
                See the <span className="italic text-warm">math.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.7] text-muted">
                Pick a sample role. The score moves, the reasoning opens up.
                This is the same breakdown you get for every real posting.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-2 text-[10px] text-muted">
              <Info className="h-3 w-3" />
              Sample data · not a live profile
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6">
          {/* selector */}
          <div className="flex flex-col gap-3">
            {sampleJobs.map((item, index) => {
              const selected = index === active;
              return (
                <Reveal key={item.id} delay={0.05 + index * 0.06}>
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    className={cn(
                      "group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6",
                      selected
                        ? "border-line-strong bg-[#262930] text-ink shadow-[0_30px_60px_-40px_rgba(0,0,0,0.8)]"
                        : "border-line bg-[#1e2127] text-ink hover:border-line-strong hover:bg-[#262930]"
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div
                          className={cn(
                            "mono text-[9px] uppercase tracking-[0.16em]",
                            selected ? "text-warning" : "text-muted"
                          )}
                        >
                          {item.company} · {item.location}
                        </div>
                        <div className="mt-1.5 font-display text-[26px] leading-none tracking-[-0.03em] sm:text-[30px]">
                          {item.role}
                        </div>
                        <div
                          className={cn(
                            "mt-2 text-[11px]",
                            selected ? "text-[#a3a8b1]" : "text-muted"
                          )}
                        >
                          {item.salary}
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <div className="font-display text-[34px] leading-none tracking-[-0.04em]">{item.score}</div>
                        <div
                          className={cn(
                            "mt-1 text-[9px]",
                            selected ? "text-warning" : "text-muted"
                          )}
                        >
                          {item.band}
                        </div>
                      </div>
                    </div>
                    <div
                      className={cn(
                        "mt-4 h-1 overflow-hidden rounded-full",
                        selected ? "bg-white/12" : "bg-panel-line"
                      )}
                    >
                      <motion.div
                        className={cn("h-full rounded-full", selected ? "bg-warning" : "bg-white/20")}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.score}%` }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                    <div
                      className={cn(
                        "mt-3 flex items-center justify-between text-[10px]",
                        selected ? "text-[#a3a8b1]" : "text-muted"
                      )}
                    >
                      <span>{selected ? "Showing breakdown" : "Click to inspect"}</span>
                      <ArrowUpRight
                        className={cn(
                          "h-3 w-3 transition-transform duration-300",
                          selected ? "text-warning" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        )}
                      />
                    </div>
                  </button>
                </Reveal>
              );
            })}
            <div className="mt-1 flex items-center gap-2 px-1 text-[10px] text-muted">
              <Sparkles className="h-3 w-3 text-warning" />
              Scores are explainable, not predictive. You decide what to do with them.
            </div>
          </div>

          {/* report */}
          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[26px] bg-[#15171b] p-6 text-ink shadow-[0_50px_100px_-50px_rgba(0,0,0,0.9)] sm:p-8">
              <div className="pointer-events-none absolute inset-0 grid-bg-fine opacity-30" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-warning/15 blur-[70px]" />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mono text-[9px] uppercase tracking-[0.16em] text-faint">
                      Match report · {job.company}
                    </div>
                    <h3 className="mt-1.5 font-display text-[32px] leading-none tracking-[-0.03em] sm:text-[38px]">
                      {job.role}
                    </h3>
                    <div className="mt-2 text-[11px] text-muted">
                      {job.location} · {job.salary}
                    </div>
                  </div>
                  <div className="hidden rounded-full border border-line bg-white/[0.03] px-3 py-1.5 text-[9px] text-muted sm:block">
                    {job.band}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:items-center">
                      <BigRing score={job.score} />
                      <div className="w-full flex-1 space-y-3">
                        {job.breakdown.map((bar, index) => (
                          <div key={bar.label}>
                            <div className="mb-1 flex items-center justify-between text-[9.5px]">
                              <span className="text-muted">{bar.label}</span>
                              <span className="mono text-faint">{bar.value}</span>
                            </div>
                            <div className="h-1 overflow-hidden rounded-full bg-white/8">
                              <motion.div
                                className="h-full rounded-full bg-gradient-to-r from-clay via-warning to-success"
                                initial={{ width: 0 }}
                                animate={{ width: `${bar.value}%` }}
                                transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <div className="mono mb-2 text-[8px] uppercase tracking-[0.16em] text-faint">
                          Matched
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {job.matched.map((skill) => (
                            <span
                              key={skill}
                              className="flex items-center gap-1 rounded-full border border-success/20 bg-success/[0.07] px-2 py-1 text-[9px] text-success"
                            >
                              <Check className="h-2 w-2" />
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="mono mb-2 text-[8px] uppercase tracking-[0.16em] text-faint">
                          Gaps
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {job.missing.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-dashed border-line px-2 py-1 text-[9px] text-faint"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 rounded-xl border border-line bg-white/[0.025] p-4">
                      <div className="mono text-[8px] uppercase tracking-[0.16em] text-faint">
                        Why it landed here
                      </div>
                      <p className="mt-1.5 font-display text-[19px] italic leading-[1.4] text-clay">
                        “{job.note}”
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-3 text-[9px] text-faint">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-success" />
                    deterministic weights · LLM extraction
                  </span>
                  <span className="mono">v1 · contract 1</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}