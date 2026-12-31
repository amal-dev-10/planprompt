import { INDEPENDENCE_NOTE, TIMELINE } from "@/lib/about";

/** "From measuring risk to understanding people", on every landing page. */
export function TimelineSection() {
  return (
    <section id="timeline" className="scroll-mt-32 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">PlanPrompt legacy</p>
        <h2 className="mt-3 max-w-2xl font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]">
          From measuring risk to understanding people
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
          {TIMELINE.map((t) => (
            <li key={t.year} className="relative border-l-2 border-line pl-6 md:border-t-2 md:border-l-0 md:pt-7 md:pr-8 md:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[9px] size-4 rounded-full bg-gold-deep ring-4 ring-white md:-top-[9px] md:left-0"
              />
              <p className="font-heading text-2xl font-medium text-ink">{t.year}</p>
              <h3 className="mt-1 text-lg font-semibold text-ink">{t.title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-muted">{t.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-xs leading-relaxed text-ink-muted">{INDEPENDENCE_NOTE}</p>
      </div>
    </section>
  );
}
