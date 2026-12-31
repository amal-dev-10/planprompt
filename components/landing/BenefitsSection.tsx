import { BENEFITS } from "@/lib/advisers";

/** Why financial professionals choose PlanPrompt, on every landing page. Same content as /advisers-mfds. */
export function BenefitsSection() {
  return (
    <section id="why-choose" className="scroll-mt-32 bg-(--tier-tint) py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">Why financial professionals choose PlanPrompt</p>
          <h2 className="mt-3 font-heading text-3xl leading-tight font-medium text-balance text-ink md:text-[42px]">
            Better early conversations, stronger relationships.
          </h2>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {BENEFITS.map((b) => (
            <li key={b.label} className="rounded-2xl bg-white p-7 ring-1 ring-line">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand">{b.label}</p>
              <h3 className="mt-3 text-lg leading-snug font-semibold text-ink">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{b.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
