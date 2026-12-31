import { TRUST_POINTS, TRUST_REASONS } from "@/lib/trust";

/** Why advisers trust PlanPrompt, on every landing page. Stays still: see Motion in globals.css. */
export function TrustSection() {
  return (
    <section id="trust" className="scroll-mt-32 bg-paper-soft py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">Why advisers trust it</p>
          <h2 className="mt-3 font-heading text-3xl leading-tight font-medium text-balance text-ink md:text-[42px]">Grounded in behavioural science, built for India.</h2>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {TRUST_REASONS.map((r) => (
            <li key={r.title}>
              <div className="h-full rounded-2xl bg-white p-7 ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/10 hover:ring-brand">
                <span className="flex size-12 items-center justify-center rounded-xl bg-lavender text-brand">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={r.icon} />
                  </svg>
                </span>
                <h3 className="mt-5 text-lg leading-snug font-semibold text-ink">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{r.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <ul
          className="mt-10 flex flex-col gap-x-8 gap-y-3 font-semibold text-ink md:flex-row md:flex-wrap md:justify-center"
        >
          {TRUST_POINTS.map((p) => (
            <li key={p} className="flex gap-3">
              <span aria-hidden="true" className="text-success">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
