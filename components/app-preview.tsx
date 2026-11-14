"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  Check,
  ChevronRight,
  FileText,
  Gauge,
  Inbox,
  LayoutDashboard,
  Lock,
  MapPin,
  Pause,
  Play,
  ScanSearch,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const stages = [
  { id: "sweep", label: "Sweep", icon: ScanSearch },
  { id: "score", label: "Score", icon: Gauge },
  { id: "tailor", label: "Tailor", icon: FileText },
  { id: "review", label: "Review", icon: ShieldCheck },
] as const;

const jobs = [
  {
    company: "Northwind",
    role: "Senior Frontend Engineer",
    location: "Remote · US",
    score: 91,
    tone: "high",
  },
  {
    company: "Halcyon",
    role: "ML Platform Engineer",
    location: "New York · Hybrid",
    score: 84,
    tone: "mid",
  },
  {
    company: "Cinder",
    role: "Product Designer",
    location: "Remote · EU",
    score: 67,
    tone: "low",
  },
  {
    company: "Fieldnote",
    role: "Staff Software Engineer",
    location: "Remote · Global",
    score: 88,
    tone: "high",
  },
];

const bars = [
  { label: "Skills", value: 96 },
  { label: "Seniority", value: 94 },
  { label: "Domain", value: 88 },
  { label: "Location", value: 100 },
];

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const start = performance.now();
    const duration = 900;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);
  return value;
}

function ScoreRing({ score, active }: { score: number; active: boolean }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const value = useCountUp(score, active);
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative grid h-[124px] w-[124px] place-items-center">
      <svg viewBox="0 0 108 108" className="h-full w-full -rotate-90">
        <circle cx="54" cy="54" r={radius} fill="none" stroke="rgba(244,241,233,0.08)" strokeWidth="6" />
        <motion.circle
          cx="54"
          cy="54"
          r={radius}
          fill="none"
          stroke="url(#score-gradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="score-gradient" x1="0" y1="0" x2="108" y2="108">
            <stop stopColor="#74c493" />
            <stop offset="0.6" stopColor="#e3a55f" />
            <stop offset="1" stopColor="#f3c489" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="font-display text-[38px] leading-none tracking-[-0.04em]">{value}</div>
          <div className="mono mt-1 text-[8px] uppercase tracking-[0.18em] text-faint">match</div>
        </div>
      </div>
    </div>
  );
}

function StageSweep() {
  return (
    <motion.div
      key="sweep"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <span className="mono text-[9px] uppercase tracking-[0.18em] text-faint">Live sweep</span>
        <span className="flex items-center gap-1.5 text-[10px] text-jade">
          <span className="h-1.5 w-1.5 rounded-full bg-jade" />
          finding roles
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/6">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-amber-deep via-amber to-amber-strong"
          initial={{ width: "4%" }}
          animate={{ width: ["4%", "72%", "88%"] }}
          transition={{ duration: 3.2, times: [0, 0.6, 1], ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
        />
      </div>
      <div className="space-y-1.5 pt-1">
        {["Greenhouse", "Lever", "Ashby"].map((source, index) => (
          <motion.div
            key={source}
            className="flex items-center justify-between rounded-lg border border-line bg-white/[0.025] px-2.5 py-2"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2, delay: index * 0.32, repeat: Infinity }}
          >
            <span className="flex items-center gap-2 text-[10px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-amber/80" />
              {source}
            </span>
            <span className="mono text-[9px] text-faint">{16 + index * 9} boards</span>
          </motion.div>
        ))}
      </div>
      <div className="flex items-center gap-2 pt-1 text-[10px] text-faint">
        <Sparkles className="h-3 w-3 text-amber" />
        Deduped. Filed. Ready for you.
      </div>
    </motion.div>
  );
}

function StageScore() {
  return (
    <motion.div
      key="score"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
      className="space-y-3"
    >
      <div className="flex items-center justify-between">
        <span className="mono text-[9px] uppercase tracking-[0.18em] text-faint">Why this match</span>
        <span className="rounded-full border border-jade/25 bg-jade/10 px-2 py-0.5 text-[9px] font-medium text-jade">
          strong
        </span>
      </div>
      <ScoreRing score={91} active />
      <div className="space-y-2">
        {bars.map((bar, index) => (
          <div key={bar.label} className="grid grid-cols-[58px_1fr_24px] items-center gap-2">
            <span className="text-[9px] text-muted">{bar.label}</span>
            <div className="h-1 overflow-hidden rounded-full bg-white/7">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-deep to-amber"
                initial={{ width: 0 }}
                animate={{ width: `${bar.value}%` }}
                transition={{ duration: 0.7, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span className="mono text-right text-[9px] text-muted">{bar.value}</span>
          </div>
        ))}
      </div>
      <p className="text-[10px] leading-relaxed text-faint">
        Two design systems shipped. Next.js migration led. One infra gap.
      </p>
    </motion.div>
  );
}

function StageTailor() {
  return (
    <motion.div
      key="tailor"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
      className="space-y-2.5"
    >
      <div className="flex items-center justify-between">
        <span className="mono text-[9px] uppercase tracking-[0.18em] text-faint">Tailored resume</span>
        <span className="flex items-center gap-1 rounded-full border border-jade/25 bg-jade/10 px-2 py-0.5 text-[9px] text-jade">
          <ShieldCheck className="h-2.5 w-2.5" />
          fact-checked
        </span>
      </div>
      <div className="rounded-lg border border-line bg-white/[0.025] p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-display text-[15px]">A. Lovelace</span>
          <span className="mono text-[8px] text-faint">northwind.pdf</span>
        </div>
        <div className="space-y-1.5">
          {[
            "Built the design system behind 4 products.",
            "Led a Next.js migration for 2.1M users.",
            "Mentored 6 engineers across two teams.",
          ].map((line, index) => (
            <motion.div
              key={line}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 * index, duration: 0.35 }}
              className="flex items-start gap-2"
            >
              <Check className="mt-0.5 h-2.5 w-2.5 shrink-0 text-jade" />
              <span className="text-[9px] leading-relaxed text-muted">{line}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-line pt-2">
          <span className="h-1 w-1 rounded-full bg-jade" />
          <span className="text-[8px] text-faint">Every line traced to your profile.</span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-[10px] text-faint">
        <FileText className="h-3 w-3 text-amber" />
        Cover letter drafted. Nothing invented.
      </div>
    </motion.div>
  );
}

function StageReview() {
  return (
    <motion.div
      key="review"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4 }}
      className="space-y-2.5"
    >
      <div className="flex items-center gap-2 rounded-lg border border-amber/25 bg-amber/10 px-2.5 py-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
        </span>
        <div className="min-w-0">
          <div className="text-[10px] font-semibold text-amber-strong">Paused for review</div>
          <div className="text-[8px] text-amber/70">The form is filled. Nothing is submitted.</div>
        </div>
      </div>
      <div className="space-y-1.5">
        {[
          { label: "Name", value: "Ada Lovelace" },
          { label: "Email", value: "ada@example.com" },
          { label: "Resume", value: "attach: tailored.pdf" },
        ].map((field) => (
          <div key={field.label} className="flex items-center justify-between rounded-md border border-line bg-white/[0.025] px-2.5 py-1.5">
            <span className="text-[8px] uppercase tracking-wide text-faint">{field.label}</span>
            <span className="flex items-center gap-1 text-[9px] text-muted">
              {field.value}
              <Check className="h-2.5 w-2.5 text-jade" />
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between rounded-md border border-dashed border-amber/25 bg-amber/[0.045] px-2.5 py-1.5">
          <span className="text-[8px] uppercase tracking-wide text-amber/70">Work auth</span>
          <span className="text-[9px] text-amber-strong">needs your answer</span>
        </div>
      </div>
      <div className="relative pt-1">
        <div className="flex h-8 items-center justify-center gap-1.5 rounded-md bg-amber text-[10px] font-semibold text-bg">
          <Lock className="h-3 w-3" />
          Submit is yours
        </div>
        <motion.div
          className="absolute -right-1 -top-2"
          animate={{ x: [8, -2, 8], y: [4, -3, 4] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" fill="#f4f1e9">
            <path d="M5.5 3.2 18.8 12l-6.1.9-2.9 5.7L5.5 3.2Z" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function AppPreview() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px", once: false });
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!playing || !inView || reduce) return;
    const timer = window.setInterval(() => {
      setStage((value) => (value + 1) % stages.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [playing, inView, reduce]);

  const selectStage = (index: number) => {
    setStage(index);
    setPlaying(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 60, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[1120px]"
    >
      <div className="pointer-events-none absolute -inset-x-8 -top-10 bottom-1/3 -z-10 rounded-[50%] bg-amber/10 blur-[90px]" />

      {/* window */}
      <div data-beam-surface className="overflow-hidden rounded-2xl border border-line-strong bg-[#111216] shadow-[0_60px_160px_-60px_rgba(0,0,0,1)]">
        {/* chrome */}
        <div className="flex h-11 items-center justify-between border-b border-line bg-[#15161a] px-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          </div>
          <div className="hidden items-center gap-2 rounded-md border border-line bg-white/[0.02] px-3 py-1 sm:flex">
            <Lock className="h-2.5 w-2.5 text-faint" />
            <span className="mono text-[9px] tracking-wide text-faint">127.0.0.1 · local session</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-jade" />
            <span className="mono text-[8px] uppercase tracking-[0.16em] text-faint">live</span>
          </div>
        </div>

        <div className="flex min-h-[420px] sm:min-h-[500px]">
          {/* sidebar */}
          <aside className="hidden w-[168px] shrink-0 flex-col border-r border-line bg-[#121317] p-3 lg:flex">
            <div className="flex items-center gap-2 px-1.5 py-1">
              <div className="grid h-5 w-5 place-items-center rounded-md bg-amber">
                <Check className="h-3 w-3 text-bg" />
              </div>
              <span className="font-display text-[15px]">JobSeeker</span>
            </div>
            <nav className="mt-5 space-y-0.5">
              {[
                { icon: LayoutDashboard, label: "Today", active: true },
                { icon: Inbox, label: "Inbox", badge: "48" },
                { icon: Briefcase, label: "Applications", badge: "2" },
                { icon: User, label: "Profile" },
                { icon: Settings, label: "Settings" },
              ].map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px]",
                    item.active ? "bg-white/[0.055] text-ink" : "text-faint"
                  )}
                >
                  <item.icon className="h-3.5 w-3.5" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && <span className="mono text-[8px] text-faint">{item.badge}</span>}
                </div>
              ))}
            </nav>
            <div className="mt-auto rounded-lg border border-line bg-white/[0.02] p-2.5">
              <div className="mono text-[8px] uppercase tracking-[0.14em] text-faint">Daily cap</div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="font-display text-[19px]">18</span>
                <span className="text-[9px] text-faint">/ 50 companies</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/8">
                <div className="h-full w-[36%] rounded-full bg-amber" />
              </div>
            </div>
          </aside>

          {/* main */}
          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <span className="mono text-[8px] uppercase tracking-[0.18em] text-faint">Wednesday, Nov 12</span>
                  <span className="h-1 w-1 rounded-full bg-faint/50" />
                  <span className="mono text-[8px] text-faint">sweep finished 08:12</span>
                </div>
                <h3 className="font-display text-[30px] leading-none tracking-[-0.03em] sm:text-[36px]">Today</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1.5 rounded-full border border-line bg-white/[0.025] px-2.5 py-1.5 sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-jade" />
                  <span className="text-[9px] text-muted">matcher live</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaying((value) => !value)}
                  className="grid h-8 w-8 place-items-center rounded-full border border-line-strong bg-white/[0.04] text-ink transition-colors hover:bg-white/10"
                  aria-label={playing ? "Pause demo" : "Play demo"}
                >
                  {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 translate-x-px" />}
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { label: "New roles", value: "48", tone: "" },
                { label: "Strong matches", value: "07", tone: "text-jade" },
                { label: "In queue", value: "02", tone: "text-amber" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-line bg-white/[0.025] px-2.5 py-2">
                  <div className={cn("font-display text-[20px] leading-none sm:text-[24px]", stat.tone)}>{stat.value}</div>
                  <div className="mt-1 text-[8px] text-faint sm:text-[9px]">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-[1.15fr_0.85fr]">
              {/* job list */}
              <div className="overflow-hidden rounded-xl border border-line bg-[#131418]">
                <div className="flex items-center justify-between border-b border-line px-3 py-2">
                  <span className="mono text-[8px] uppercase tracking-[0.18em] text-faint">Inbox</span>
                  <ChevronRight className="h-3 w-3 text-faint" />
                </div>
                <div className="divide-y divide-line">
                  {jobs.map((job, index) => (
                    <button
                      key={job.role}
                      type="button"
                      onClick={() => setSelected(index)}
                      className={cn(
                        "flex w-full items-center gap-2.5 px-3 py-2.5 text-left transition-colors",
                        selected === index ? "bg-white/[0.045]" : "hover:bg-white/[0.025]"
                      )}
                    >
                      <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-line bg-white/[0.04] text-[9px] font-semibold text-muted">
                        {job.company.slice(0, 1)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[10px] font-medium text-ink sm:text-[11px]">{job.role}</div>
                        <div className="mt-0.5 flex items-center gap-1.5 text-[8px] text-faint">
                          <span className="truncate">{job.company}</span>
                          <span className="h-0.5 w-0.5 rounded-full bg-faint/60" />
                          <span className="truncate">{job.location}</span>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "mono shrink-0 rounded-full border px-1.5 py-0.5 text-[8px]",
                          job.score >= 85
                            ? "border-jade/25 bg-jade/10 text-jade"
                            : job.score >= 75
                              ? "border-amber/25 bg-amber/10 text-amber"
                              : "border-line bg-white/[0.03] text-faint"
                        )}
                      >
                        {job.score}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between px-3 py-2 text-[8px] text-faint">
                  <span>48 roles · 7 strong</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-2.5 w-2.5" />
                    US + remote
                  </span>
                </div>
              </div>

              {/* detail */}
              <div className="rounded-xl border border-line bg-[#131418] p-3">
                <div className="mb-2.5 flex items-center gap-1.5 overflow-hidden rounded-lg border border-line bg-[#0f1013] p-0.5">
                  {stages.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectStage(index)}
                      className={cn(
                        "relative flex flex-1 items-center justify-center gap-1 rounded-[6px] px-1 py-1.5 text-[8px] font-medium transition-colors",
                        stage === index ? "bg-white/[0.075] text-ink" : "text-faint hover:text-muted"
                      )}
                    >
                      <item.icon className="h-2.5 w-2.5" />
                      <span className="hidden sm:inline">{item.label}</span>
                      {stage === index && (
                        <motion.span
                          layoutId="stage-underline"
                          className="absolute inset-x-1.5 bottom-0.5 h-px bg-amber/70"
                        />
                      )}
                    </button>
                  ))}
                </div>
                <div className="min-h-[236px]">
                  <AnimatePresence mode="wait">
                    {stage === 0 && <StageSweep />}
                    {stage === 1 && <StageScore />}
                    {stage === 2 && <StageTailor />}
                    {stage === 3 && <StageReview />}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* status bar */}
        <div className="flex items-center justify-between border-t border-line bg-[#0f1013] px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-jade opacity-50" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-jade" />
            </span>
            <span className="mono text-[8px] uppercase tracking-[0.16em] text-faint">local sidecar · contract v1</span>
          </div>
          <span className="mono hidden text-[8px] uppercase tracking-[0.16em] text-faint sm:block">
            no cloud · no account
          </span>
        </div>
      </div>

      {/* floating annotations */}
      <div className="pointer-events-none absolute -left-28 top-1/3 hidden 2xl:block">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="glass rounded-xl px-3 py-2"
        >
          <div className="mono text-[8px] uppercase tracking-[0.16em] text-faint">Score</div>
          <div className="mt-0.5 flex items-baseline gap-1">
            <span className="font-display text-[22px] leading-none">91</span>
            <span className="text-[9px] text-jade">strong</span>
          </div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute -right-10 top-[46%] hidden 2xl:block">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="glass rounded-xl px-3 py-2"
        >
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-jade" />
            <span className="text-[10px] text-muted">Fact-checked</span>
          </div>
          <div className="mono mt-0.5 text-[8px] text-faint">0 claims invented</div>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute -bottom-4 left-1/2 hidden -translate-x-1/2 xl:block">
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="glass flex items-center gap-2 rounded-full px-3.5 py-2"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          <span className="text-[10px] text-muted">Paused before Submit — by design</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
