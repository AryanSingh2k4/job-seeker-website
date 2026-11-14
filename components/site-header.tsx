"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Github, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LogoMark, Wordmark } from "@/components/logo";
import { Magnetic } from "@/components/ui/magnetic";
import { nav, site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    setHidden(latest > previous && latest > 180 && !open);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -96, opacity: 0 }}
        animate={{ y: hidden ? -104 : 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <div
          className={cn(
            "relative mx-auto flex h-[58px] max-w-[1160px] items-center justify-between gap-3 rounded-full border px-2.5 transition-[background-color,border-color,box-shadow] duration-500",
            scrolled && !open
              ? "border-line-strong bg-[#171a21]/90 shadow-[0_26px_70px_-30px_rgba(0,0,0,1)] backdrop-blur-2xl"
              : "border-line bg-[#171a21]/60 shadow-[0_18px_50px_-34px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          )}
        >
          {/* glass sheen */}
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-2 pr-3"
            aria-label="JobSeeker home"
          >
            <LogoMark className="h-7 w-7 transition-transform duration-500 group-hover:rotate-[-8deg]" />
            <Wordmark className="text-[20px]" />
          </a>

          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex"
            aria-label="Primary"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative rounded-full px-3.5 py-1.5 text-[12.5px] font-medium text-muted transition-colors duration-300 hover:bg-white/[0.05] hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={site.repo}
              target="_blank"
              rel="noreferrer"
              aria-label="JobSeeker on GitHub"
              className="hidden h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-ink sm:grid"
            >
              <Github className="h-[15px] w-[15px]" />
            </a>
            <Magnetic strength={0.16}>
              <a
                href="#download"
                className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[12.5px] font-semibold text-bg transition-colors hover:bg-amber-strong"
              >
                Download
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-bg/95 pt-[86px] backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col px-6 pt-8" aria-label="Mobile">
              {nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index + 0.05, duration: 0.45 }}
                  className="flex items-baseline justify-between border-b border-line py-5"
                >
                  <span className="display text-[34px]">{item.label}</span>
                  <span className="mono text-[10px] text-faint">0{index + 1}</span>
                </motion.a>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.45 }}
              className="mt-auto space-y-3 px-6 pb-10"
            >
              <a
                href="#download"
                onClick={() => setOpen(false)}
                className="flex h-14 items-center justify-center gap-2 rounded-full bg-amber text-[15px] font-semibold text-bg"
              >
                Download JobSeeker
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={site.repo}
                target="_blank"
                rel="noreferrer"
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-line text-[13px] font-medium text-muted"
              >
                <Github className="h-4 w-4" />
                View source on GitHub
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}