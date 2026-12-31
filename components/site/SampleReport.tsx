import { AnimalIcon } from "@/components/Brand";
import Link from "next/link";
import { LEVELS, SAMPLE_REPORT, type Level, type ReportTrait } from "@/lib/sampleReport";
import { SIGNUP_URL } from "@/lib/tiers";

const R = SAMPLE_REPORT;

/**
 * Low / Moderate / High as a three-step meter. One colour for every level:
 * no result is "good" or "bad", so the meter mustn't suggest it. With `draw`,
 * the steps fill in once, when the meter scrolls into view.
 */
export function LevelMeter({ score, draw = false }: { score: Level; draw?: boolean }) {
  const filled = LEVELS.indexOf(score) + 1;
  return (
    <span className="flex shrink-0 items-center gap-2.5">
      <span className="flex gap-1" aria-hidden="true" data-reveal={draw ? "chart" : undefined}>
        {LEVELS.map((l, i) => (
          <span key={l} className="h-2 w-6 overflow-hidden rounded-full bg-line">
            {i < filled && (
              <span
                className={`block h-full rounded-full bg-(--tier-accent) ${draw ? "meter-step" : ""}`}
                style={{ "--i": i } as React.CSSProperties}
              />
            )}
          </span>
        ))}
      </span>
      <span className="w-[4.5rem] text-sm font-semibold text-(--tier-accent-ink)">{score}</span>
    </span>
  );
}

/** One report row: the client's text on the left, the adviser's note beside it (below it on small screens). */
function Row({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <div className="grid lg:grid-cols-[1fr_19rem]">
      <div className="px-5 py-6 sm:px-9">{children}</div>
      <div className={`lg:border-l lg:border-line lg:bg-(--tier-tint)/50 lg:px-6 lg:py-6 ${note ? "px-5 pb-6 sm:px-9" : "hidden lg:block"}`}>
        {note && (
          <div className="border-l-2 border-gold-deep pl-4">
            <p className="text-xs font-semibold text-gold-ink">Financial professional note</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink">{note}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function Trait({ trait }: { trait: ReportTrait }) {
  return (
    <Row note={trait.adviser}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h4 className="text-lg font-semibold text-ink">{trait.name}</h4>
        <LevelMeter score={trait.score} draw />
      </div>
      <p className="mt-3 leading-relaxed text-ink">{trait.meaning}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{trait.about}</p>
    </Row>
  );
}

/** The sample report, laid out for reading on screen. Ends where the public sample ends: before the Financial Comfort Zone. */
export function SampleReport() {
  return (
    <article aria-label={`Sample report: ${R.title}`} className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-brand-deep/10 ring-1 ring-line">
      <div className="hidden border-b border-line text-sm font-semibold lg:grid lg:grid-cols-[1fr_19rem]">
        <p className="px-9 py-3 text-ink-muted">What your client receives</p>
        <p className="border-l border-line bg-(--tier-tint)/50 px-6 py-3 text-gold-ink">How you could use it</p>
      </div>

      <header className="bg-(--tier-tint) px-5 py-8 sm:px-9">
        <h2 className="max-w-xl font-heading text-2xl leading-tight font-medium text-ink sm:text-3xl">{R.title}</h2>
        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
          {[
            ["Client", R.client],
            ["Date", R.date],
            ["Adviser", R.adviserName],
          ].map(([label, value]) => (
            <div key={label} className="flex gap-1.5">
              <dt className="text-ink-muted">{label}:</dt>
              <dd className="font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Row>
        <p className="font-semibold text-(--tier-accent-ink)">Namaste {R.client},</p>
        {R.greeting.map((g) => (
          <p key={g} className="mt-2 leading-relaxed text-ink-muted">
            {g}
          </p>
        ))}
      </Row>

      <section id="personality" className="scroll-mt-32 border-t border-line">
        <Row note={R.personality.adviser}>
          <h3 className="font-heading text-xl font-medium text-ink sm:text-2xl">Your Financial Personality</h3>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row">
            <span aria-hidden="true" className="flex size-24 shrink-0 items-center justify-center rounded-xl bg-gold-deep text-white">
              <AnimalIcon name={R.personality.icon} className="size-16" />
            </span>
            <div>
              <p className="text-lg font-semibold text-ink">{R.personality.name}</p>
              <p className="text-sm text-ink-muted">{R.personality.symbol}</p>
              <p className="mt-3 rounded-lg bg-gold-tint px-4 py-3 text-[15px] text-ink">
                <span className="font-semibold text-gold-ink">Blessing: </span>“{R.personality.blessing}”
              </p>
            </div>
          </div>
          <p className="mt-5 leading-relaxed text-ink">{R.personality.description}</p>
        </Row>
      </section>

      {R.sections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-32">
          <div className="border-y border-line bg-(--tier-tint) px-5 py-5 sm:px-9">
            <h3 className="font-heading text-xl font-medium text-ink sm:text-2xl">{s.title}</h3>
            {"intro" in s && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-muted">{s.intro}</p>}
          </div>
          <div className="divide-y divide-line">
            {s.traits.map((t) => (
              <Trait key={t.name} trait={t} />
            ))}
          </div>
        </section>
      ))}

      <footer className="flex flex-col gap-4 border-t border-line bg-(--tier-tint) px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-9">
        <div>
          <h3 className="font-heading text-xl font-medium text-ink sm:text-2xl">Next in the report: Financial Comfort Zone</h3>
          <p className="mt-1.5 text-[15px] text-ink-muted">This part isn&apos;t in the public sample. Get started to see the complete report.</p>
        </div>
        <Link href={SIGNUP_URL} className="shrink-0 rounded-lg bg-brand-deep px-5 py-3 text-center font-semibold text-white transition hover:brightness-110">
          Get started
        </Link>
      </footer>
    </article>
  );
}
