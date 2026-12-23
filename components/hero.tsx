"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Play } from "lucide-react";
import { AppPreview } from "@/components/app-preview";
import { HeroBeamBackdrop, HeroBeamRim } from "@/components/hero-beam";
import { LogoMark } from "@/components/logo";
import { Magnetic } from "@/components/ui/magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const previewRef = useRef<HTMLDivElement>(null);

  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <HeroBeamBackdrop surfaceRef={previewRef} />
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg mask-radial opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_84%_4%,rgba(116,196,147,0.14),transparent_62%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(52%_46%_at_4%_20%,rgba(203,183,154,0.13),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_44%_at_40%_0%,rgba(224,180,92,0.09),transparent_72%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(44%_38%_at_24%_72%,rgba(224,134,111,0.07),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,33,39,0.55)_0%,rgba(21,23,27,0)_36%,rgba(21,23,27,0)_70%,#15171b_100%)]" />
        <div className="absolute left-1/2 top-[26rem] h-[30rem] w-[54rem] -translate-x-1/2 rounded-full bg-clay/[0.07] blur-[130px]" />
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:pt-28">
        <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center text-center">
          <h1 className="display flex flex-wrap items-center justify-center gap-x-[0.15em] gap-y-2 text-[clamp(3.2rem,9vw,7.2rem)] leading-[1.06] text-ink">
            <motion.span
              className="inline-block pr-[0.02em]"
              initial={reduce ? false : { y: "0.42em", opacity: 0, filter: "blur(10px)" }}
              animate={{ y: "0em", opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.05, delay: 0.12, ease }}
            >
              Meet
            </motion.span>
            <motion.span
              className="inline-grid place-items-center pb-[0.02em]"
              initial={reduce ? false : { scale: 0.55, opacity: 0, rotate: -14 }}
              animate={{ scale: 1, opacity: 1, rotate: -3.5 }}
              transition={{ duration: 0.9, delay: 0.26, ease }}
            >
              <LogoMark className="h-[0.56em] w-[0.56em] drop-shadow-[0_0_46px_rgba(203,183,154,0.4)]" />
            </motion.span>
            <motion.span
              className="inline-block pr-[0.07em] italic text-warm"
              initial={reduce ? false : { y: "0.46em", opacity: 0, filter: "blur(10px)" }}
              animate={{ y: "0em", opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.15, delay: 0.3, ease }}
            >
              JobSeeker
            </motion.span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-[620px] text-pretty text-[16px] leading-[1.65] text-muted sm:mt-7 sm:text-[18px]"
          >
            JobSeeker finds the roles worth your time, scores them against the
            real you, and fills the application in a browser you can watch.
            <span className="text-ink"> It stops before Submit.</span>
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.62 }}
            className="mt-8 flex flex-col items-center gap-3 sm:mt-9 sm:flex-row"
          >
            <Magnetic strength={0.2}>
              <a
                href="#download"
                className="group relative inline-flex h-12 items-center gap-2.5 overflow-hidden rounded-full bg-ink pl-6 pr-5 text-[14px] font-semibold text-bg transition-colors hover:bg-white/90"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                Download for Windows
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <a
              href="#how"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full border border-line px-5 text-[14px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full border border-line bg-white/[0.035] transition-colors group-hover:border-warning/50 group-hover:bg-warning/10">
                <Play className="h-2.5 w-2.5 translate-x-px text-warning" />
              </span>
              See how a run works
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-faint"
          >
            <span className="flex items-center gap-1.5">
              <span className="h-1 w-1 rounded-full bg-success" />
              Free while in beta
            </span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span>Windows 10+</span>
            <span className="hidden h-3 w-px bg-line sm:block" />
            <span>No account. No cloud.</span>
          </motion.div>
        </div>

        <div ref={previewRef} className="relative mx-auto mt-14 w-full max-w-[1120px] sm:mt-20">
          <div className="relative z-10">
            <AppPreview />
          </div>
          <HeroBeamRim />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mx-auto mt-16 flex max-w-[1120px] items-center justify-between gap-6 border-t border-line pt-5"
        >
          <div className="flex items-center gap-2 text-[10px] text-faint">
            <span className="mono uppercase tracking-[0.16em]">The whole run</span>
            <span className="h-px w-8 bg-line" />
            <span>Sweep · Score · Tailor · Review</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-faint">
            <span>Scroll to see the product</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3 w-3" />
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
