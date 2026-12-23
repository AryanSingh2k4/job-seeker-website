"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { steps } from "@/lib/content";
import { StepVisual } from "@/components/step-visuals";
import { Reveal } from "@/components/ui/reveal";

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const cards = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      // The card whose sticky top has been reached is the one on screen.
      const next = cards.current.reduce((acc, card, index) => {
        if (!card) return acc;
        const stickyTop = 104 + index * 18;
        return card.getBoundingClientRect().top <= stickyTop + 2 ? index : acc;
      }, 0);
      setActive(next);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="how" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="max-w-[760px]">
          <Reveal>
            <div className="eyebrow flex items-center gap-2.5">
              <span className="h-px w-8 bg-clay/70" />
              How it works
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display mt-5 text-[clamp(2.6rem,5.2vw,4.6rem)]">
              A quieter way to run
              <br />
              the <span className="italic text-warm">whole hunt.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-[560px] text-[16px] leading-[1.65] text-muted sm:text-[17px]">
              Four steps, one loop. Discovery, scoring, tailoring and the
              application form — wired together so you can stop juggling tabs
              and start making decisions.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-14">
          {/* progress rail */}
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <div className="eyebrow mb-5">The run</div>
              <div className="relative border-l border-line pl-0">
                {steps.map((step, index) => (
                  <a
                    key={step.number}
                    href={`#step-${index}`}
                    className="group relative flex items-baseline gap-3 py-2.5 pl-5"
                  >
                    <span
                      className={`absolute -left-px top-2.5 bottom-2.5 w-px origin-top bg-accent transition-transform duration-500 ${
                        active === index ? "scale-y-100" : "scale-y-0"
                      }`}
                    />
                    <span
                      className={`mono text-[10px] transition-colors ${
                        active === index ? "text-accent" : "text-faint"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`text-[13px] font-medium transition-colors ${
                        active === index ? "text-ink" : "text-faint group-hover:text-muted"
                      }`}
                    >
                      {step.kicker}
                    </span>
                  </a>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-line bg-white/[0.02] p-3.5">
                <div className="mono text-[8px] uppercase tracking-[0.16em] text-faint">Guardrail</div>
                <div className="mt-1.5 text-[12px] leading-relaxed text-muted">
                  No run can submit an application. Ever.
                </div>
              </div>
            </div>
          </div>

          {/* sticky cards */}
          <div className="relative">
            {steps.map((step, index) => (
              <div
                key={step.number}
                id={`step-${index}`}
                ref={(node) => {
                  cards.current[index] = node;
                }}
                className="scroll-mt-28 lg:sticky"
                style={{ top: `${104 + index * 18}px`, zIndex: index + 1 }}
              >
                <div className="mb-5 overflow-hidden rounded-[26px] border border-line bg-gradient-to-br from-[#262930] via-[#1a1d23] to-[#15171b] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.95)] sm:mb-6 lg:mb-8">
                  <div className="grid lg:grid-cols-[1.02fr_0.98fr]">
                    <div className="relative p-7 sm:p-10 lg:p-12">
                      <div className="flex items-center gap-3">
                        <span className="mono text-[11px] text-accent">{step.number}</span>
                        <span className="h-px w-8 bg-accent/40" />
                        <span className="eyebrow">{step.kicker}</span>
                      </div>
                      <h3 className="display mt-5 max-w-[14ch] text-[clamp(2rem,3.6vw,3.35rem)]">
                        {step.title}
                      </h3>
                      <p className="mt-5 max-w-[46ch] text-[14.5px] leading-[1.7] text-muted sm:text-[15px]">
                        {step.body}
                      </p>
                      <div
                        className="mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px]"
                        style={{
                          borderColor: `${step.accent}33`,
                          backgroundColor: `${step.accent}0d`,
                          color: step.accent,
                        }}
                      >
                        <span className="h-1 w-1 rounded-full" style={{ backgroundColor: step.accent }} />
                        {step.detail}
                      </div>
                      <div className="mt-6 flex items-center gap-1.5 text-[11px] text-faint transition-colors hover:text-muted">
                        <a href="#product" className="inline-flex items-center gap-1.5">
                          See it in the product
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    <div className="relative min-h-[330px] overflow-hidden border-t border-line bg-[#181a20] lg:min-h-full lg:border-l lg:border-t-0">
                      <div className="pointer-events-none absolute inset-0 grid-bg-fine opacity-40" />
                      <div
                        className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full blur-[70px]"
                        style={{ backgroundColor: `${step.accent}18` }}
                      />
                      <div className="pointer-events-none absolute right-4 top-4 font-display text-[120px] leading-none text-white/[0.025]">
                        {step.number}
                      </div>
                      <div className="relative h-full">
                        <StepVisual index={index} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}