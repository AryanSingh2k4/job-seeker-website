import { stats } from "@/lib/content";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";

export function Stats() {
  return (
    <section className="relative border-y border-line bg-bg-soft/50">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className="relative px-1 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              {index > 0 && (
                <span className="absolute -left-0 top-1 hidden h-14 w-px bg-line lg:block" />
              )}
              <div className="flex items-baseline gap-1">
                <span className="display text-[clamp(2.6rem,4.6vw,4.2rem)] leading-none text-ink">
                  <Counter value={stat.value} />
                </span>
                <span className="font-display text-[clamp(1.4rem,2.4vw,2rem)] text-amber">
                  {stat.suffix}
                </span>
              </div>
              <p className="mt-2 max-w-[200px] text-[11.5px] leading-relaxed text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}