import { ArrowUpRight, Check, KeyRound, MonitorCheck } from "lucide-react";
import { site } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";

const included = [
  "Unlimited job discovery and scoring",
  "Unlimited tailored resumes and cover letters",
  "Visible automation browser + review gate",
  "Local database, local artifacts, CSV export",
  "Bring your own model key — or run without one",
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-[760px] text-center">
          <Reveal>
            <div className="eyebrow">What it costs</div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="display mt-5 text-[clamp(2.8rem,5.4vw,4.8rem)]">
              Free while it's
              <br />
              <span className="italic text-warm">in beta.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-5 max-w-[520px] text-[15.5px] leading-[1.7] text-muted">
              No card. No account. No trial timer. The work happens on your
              machine, so there's no server bill to pass on.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <div className="relative mx-auto mt-12 max-w-[980px] overflow-hidden rounded-[28px] border border-line bg-[#1e2127] shadow-[0_60px_120px_-70px_rgba(0,0,0,1)]">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warning/50 to-transparent" />
            <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-warning/10 blur-[80px]" />

            <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="border-b border-line p-8 sm:p-10 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.1em] text-warning">
                    <span className="h-1 w-1 rounded-full bg-warning" />
                    Beta
                  </span>
                  <span className="mono text-[9px] text-faint">v{site.version}</span>
                </div>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="display text-[92px] leading-none tracking-[-0.06em] sm:text-[112px]">$0</span>
                  <span className="text-[13px] text-muted">/ during beta</span>
                </div>
                <p className="mt-4 max-w-[300px] text-[12.5px] leading-relaxed text-faint">
                  The beta build is complete enough to run a real search. When
                  1.0 ships, pricing will be announced — not retroactively
                  applied to your beta install.
                </p>
                <Magnetic strength={0.18}>
                  <a
                    href="#download"
                    className="group mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-semibold text-bg transition-colors hover:bg-white/90"
                  >
                    Download the beta
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>
              </div>

              <div className="p-8 sm:p-10">
                <div className="mono text-[9px] uppercase tracking-[0.16em] text-faint">
                  Included in the beta
                </div>
                <ul className="mt-4 space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-success/25 bg-success/10">
                        <Check className="h-2.5 w-2.5 text-success" />
                      </span>
                      <span className="text-[12.5px] leading-relaxed text-muted">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-white/[0.025] p-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-medium text-ink">
                      <KeyRound className="h-3 w-3 text-warning" />
                      Bring your own key
                    </div>
                    <div className="mt-1 text-[9.5px] leading-relaxed text-faint">
                      OpenAI, Anthropic, Gemini, or a local endpoint.
                    </div>
                  </div>
                  <div className="rounded-xl border border-line bg-white/[0.025] p-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-medium text-ink">
                      <MonitorCheck className="h-3 w-3 text-success" />
                      Runs on Windows 10+
                    </div>
                    <div className="mt-1 text-[9.5px] leading-relaxed text-faint">
                      No server. No Docker. No account setup.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}