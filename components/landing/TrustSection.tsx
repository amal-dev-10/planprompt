import { TRUST_POINTS, TRUST_REASONS } from "@/lib/trust";

/** Why financial professionals trust PlanPrompt, on every landing page. */
export function TrustSection() {
  return (
    <section id="trust" className="scroll-mt-32 bg-paper-soft py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">Why financial professionals trust it</p>
        <h2 className="mt-3 max-w-2xl font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]">
          Grounded in behavioural science, built for India.
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {TRUST_REASONS.map((r) => (
            <li key={r.title} className="border-l-2 border-brand pl-4">
              <h3 className="leading-snug font-semibold text-ink">{r.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{r.body}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-col gap-x-8 gap-y-2 text-sm font-semibold text-ink md:flex-row md:flex-wrap">
          {TRUST_POINTS.map((p) => (
            <li key={p} className="flex gap-2">
              <span aria-hidden="true" className="text-success">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
