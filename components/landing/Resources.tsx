import Link from "next/link";
import { EventCard, PaperCard } from "@/components/site/cards";
import { ResearchCallBand } from "@/components/site/ResearchCallBand";
import { UPCOMING_EVENTS } from "@/lib/events";
import { RESEARCH } from "@/lib/research";

/**
 * "Research & events" strip near the end of every landing page: a lighter next
 * step for visitors who aren't ready to get started yet.
 */
export function Resources() {
  const papers = RESEARCH.slice(0, 2);
  const nextEvent = UPCOMING_EVENTS[0];
  return (
    <section id="research" className="scroll-mt-32 bg-paper-soft py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">Research &amp; events</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-ink md:text-[42px]">
              Not ready to start? Learn with us first.
            </h2>
          </div>
          <div className="flex gap-5 text-sm font-semibold">
            <Link href="/research" className="text-(--tier-accent-ink) hover:underline">
              All research →
            </Link>
            <Link href="/events" className="text-(--tier-accent-ink) hover:underline">
              All events →
            </Link>
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {papers.map((p, i) => (
            <div key={p.slug} data-reveal style={{ "--d": i * 2 } as React.CSSProperties}>
              <PaperCard paper={p} compact />
            </div>
          ))}
          {nextEvent && (
            <div data-reveal style={{ "--d": 4 } as React.CSSProperties}>
              <EventCard event={nextEvent} />
            </div>
          )}
        </div>
        <div className="mt-8">
          <ResearchCallBand from="home" />
        </div>
      </div>
    </section>
  );
}
