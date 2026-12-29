import { AnimalIcon } from "@/components/Brand";
import Link from "next/link";
import { LevelMeter } from "@/components/site/SampleReport";
import { SAMPLE_REPORT, SAMPLE_REPORT_URL } from "@/lib/sampleReport";

/** "See it first": the top of the sample report, linking to the whole thing. */
export function SampleReportPreview() {
  const { client, title, personality, sections } = SAMPLE_REPORT;
  const traits = [sections[0].traits[0], sections[0].traits[4], sections[1].traits[2]];
  return (
    <section id="sample-report" className="scroll-mt-32 overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-reveal="left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">See it first</p>
          <h2 className="mt-3 font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]">
            See a client report before you commit.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            One sample client, eleven behavioural results, and a note beside each on how you could use it.
          </p>
          <Link
            href={SAMPLE_REPORT_URL}
            className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-(--tier-accent) px-6 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            See the sample report
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div data-reveal style={{ "--d": 2 } as React.CSSProperties}>
          <Link
            href={SAMPLE_REPORT_URL}
            aria-hidden="true"
            tabIndex={-1}
            className="relative block max-h-[30rem] overflow-hidden rounded-t-2xl bg-white shadow-2xl shadow-black/10 ring-1 ring-line transition-transform duration-500 hover:-translate-y-1.5"
          >
            <div className="bg-(--tier-tint) px-6 py-6 sm:px-8">
              <p className="font-heading text-xl leading-tight font-medium text-ink">{title}</p>
              <p className="mt-2 text-sm text-ink-muted">Client: {client}</p>
            </div>
            <div className="px-6 py-6 sm:px-8">
              <div className="flex items-center gap-4">
                <span className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-gold-deep text-white">
                  <AnimalIcon name={personality.icon} className="size-11" />
                </span>
                <div>
                  <p className="font-semibold text-ink">{personality.name}</p>
                  <p className="text-sm text-ink-muted">{personality.symbol}</p>
                </div>
              </div>
              <ul className="mt-5 divide-y divide-line border-t border-line">
                {traits.map((t) => (
                  <li key={t.name} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-ink">{t.name}</span>
                      <LevelMeter score={t.score} />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{t.meaning}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent" />
          </Link>
        </div>
      </div>
    </section>
  );
}
