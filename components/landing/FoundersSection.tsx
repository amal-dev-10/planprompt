import Link from "next/link";
import { Portrait } from "@/components/site/Founders";
import { ABOUT_URL, FOUNDERS, INDEPENDENCE_NOTE } from "@/lib/about";

/** Who is behind PlanPrompt, on every landing page. */
export function FoundersSection() {
  return (
    <section id="founders" className="scroll-mt-32 bg-(--tier-tint) py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">Our founders</p>
          <h2 className="mt-3 font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]">
            Built by the people who defined risk profiling.
          </h2>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <figure key={f.name} data-reveal style={{ "--d": 1 + i * 2 } as React.CSSProperties} className="flex flex-col">
              <blockquote className="font-heading text-xl leading-snug text-ink md:text-2xl">“{f.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <Portrait founder={f} className="size-20" />
                <span>
                  <span className="block text-lg font-semibold text-ink">{f.name}</span>
                  <span className="block text-[15px] text-ink-muted">
                    {f.role}
                    {f.name === "Paul Resnik" && ", and co-founder of FinaMetrica"}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link href={ABOUT_URL} className="group mt-12 inline-flex items-center gap-2 font-semibold text-(--tier-accent-ink) hover:underline">
          Read their story
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink-muted">{INDEPENDENCE_NOTE}</p>
      </div>
    </section>
  );
}
