"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { faqs, site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div>
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <div className="eyebrow flex items-center gap-2.5">
                  <span className="h-px w-8 bg-clay/70" />
                  Questions
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="display mt-5 text-[clamp(2.8rem,5vw,4.5rem)]">
                  Short answers,
                  <br />
                  <span className="italic text-warm">no fine print.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-5 max-w-[320px] text-[14px] leading-[1.7] text-muted">
                  If something is missing, open an issue. The source is public
                  and the roadmap is small on purpose.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <a
                  href={`${site.repo}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-7 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink"
                >
                  Ask us something else
                  <ArrowUpRight className="h-3.5 w-3.5 text-clay transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Reveal>
            </div>
          </div>

          <div>
            <div className="border-t border-line">
              {faqs.map((faq, index) => {
                const isOpen = open === index;
                return (
                  <Reveal key={faq.q} delay={Math.min(index * 0.04, 0.2)}>
                    <div className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                      >
                        <span
                          className={`text-[14.5px] font-medium transition-colors sm:text-[15.5px] ${
                            isOpen ? "text-ink" : "text-muted group-hover:text-ink"
                          }`}
                        >
                          {faq.q}
                        </span>
                        <span
                          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${
                            isOpen
                              ? "border-warning/40 bg-warning/10 text-warning"
                              : "border-line text-faint group-hover:border-line-strong"
                          }`}
                        >
                          {isOpen ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-panel-${index}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-[620px] pb-6 pr-10 text-[13px] leading-[1.75] text-muted">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}