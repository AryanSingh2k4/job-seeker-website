import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";
import { LogoMark } from "@/components/logo";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-40 mask-radial" />
        <div className="absolute left-1/2 top-1/2 h-[34rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 accent-glow" />
        <div className="absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-clay/20" />
        <div className="absolute left-1/2 top-1/2 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />
      </div>

      <div className="mx-auto flex max-w-[1000px] flex-col items-center px-5 text-center sm:px-8">
        <Reveal>
          <div className="flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-[10px] text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            Beta is open · Windows 10+
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display mt-7 text-[clamp(2.9rem,6.6vw,6.4rem)]">
            Your next application
            <br />
            can tell the <span className="italic text-warm">truth.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-[520px] text-[15.5px] leading-[1.7] text-muted">
            Find the roles worth your time. Walk into the interview knowing
            every line on the page is yours.
          </p>
        </Reveal>
        <Reveal delay={0.22}>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <Magnetic strength={0.2}>
              <a
                href="#download"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-ink pl-6 pr-5 text-[14px] font-semibold text-bg transition-colors hover:bg-white/90"
              >
                Download JobSeeker
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
            <a
              href="#privacy"
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-[13.5px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              Read the principles
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex items-center gap-3 text-[10px] text-faint">
            <LogoMark className="h-5 w-5 opacity-60" />
            <span className="mono uppercase tracking-[0.18em]">Apply with proof.</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}