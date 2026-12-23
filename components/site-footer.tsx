import { ArrowUpRight, Github } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { footerColumns, site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-bg">
      <div className="mx-auto max-w-[1320px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <div>
              <a href="#top" className="inline-flex items-center gap-2.5" aria-label="JobSeeker home">
                <LogoMark className="h-9 w-9" />
                <span className="font-display text-[27px] leading-none tracking-[-0.03em]">JobSeeker</span>
              </a>
              <p className="mt-6 max-w-[460px] font-display text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.18] tracking-[-0.03em] text-clay">
                A private job-search workspace that finds, scores, tailors and
                fills — then hands you the keys before Submit.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <a
                  href={site.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3.5 text-[11.5px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={site.releases}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3.5 text-[11.5px] text-muted transition-colors hover:border-line-strong hover:text-ink"
                >
                  Releases
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <span className="inline-flex h-9 items-center gap-2 rounded-full border border-success/20 bg-success/[0.05] px-3.5 text-[11px] text-success">
                  <span className="h-1 w-1 rounded-full bg-success" />
                  Local-first
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h3 className="mono text-[9px] uppercase tracking-[0.16em] text-faint">
                    {column.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => {
                      const external = link.href.startsWith("http");
                      return (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                            className="group inline-flex items-center gap-1 text-[12px] text-muted transition-colors hover:text-ink"
                          >
                            {link.label}
                            {external && (
                              <ArrowUpRight className="h-2.5 w-2.5 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                            )}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-faint">
            <span>© {new Date().getFullYear()} JobSeeker</span>
            <span className="h-3 w-px bg-line" />
            <span>Every submission is yours.</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] text-faint">
            <span className="mono uppercase tracking-[0.14em]">Tauri 2 · Next.js · FastAPI</span>
            <span className="h-3 w-px bg-line" />
            <span className="mono uppercase tracking-[0.14em]">Made for the long search</span>
          </div>
        </div>
      </div>
    </footer>
  );
}