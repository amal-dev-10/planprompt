import Link from "next/link";
import type { PlanPromptEvent } from "@/lib/events";
import type { ResearchPaper } from "@/lib/research";

/** Cards reused across Research, Events, Get Started and the landing page. */

export function PaperCard({ paper, compact }: { paper: ResearchPaper; compact?: boolean }) {
  return (
    <Link
      href={`/research/${paper.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 hover:ring-brand/30"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
      <span className="w-fit rounded-full bg-lavender px-2.5 py-1 text-xs font-semibold text-brand">{paper.kind}</span>
      <h3 className="mt-4 font-serif text-xl leading-snug font-semibold text-ink">{paper.title}</h3>
      {!compact && <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{paper.subtitle}</p>}
      <p className="mt-auto pt-5 text-xs text-ink-muted">For {paper.audience}</p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
        Read summary &amp; download
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

export function SampleBadge() {
  return (
    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-amber-800">
      Sample
    </span>
  );
}

export function EventCard({ event }: { event: PlanPromptEvent }) {
  const past = event.status === "past";
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 hover:ring-brand/30"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-lavender px-2.5 py-1 text-xs font-semibold text-brand">{event.format}</span>
        {event.sample && <SampleBadge />}
      </div>
      <p className="mt-4 text-sm font-semibold text-gold-deep">
        {event.dateLabel} · {event.timeLabel}
      </p>
      <h3 className="mt-1.5 font-serif text-xl leading-snug font-semibold text-ink">{event.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{event.summary}</p>
      <p className="mt-auto flex items-center gap-1.5 pt-5 text-sm text-ink-muted">
        <span aria-hidden="true">{event.location === "Online" ? "💻" : "📍"}</span>
        {event.location}
      </p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
        {past ? (event.recordingUrl ? "Watch the recording" : "See highlights") : "Register"}
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

/** "What next" links at the end of a page, so every page leads somewhere. */
export function NextSteps({ items }: { items: { eyebrow: string; title: string; body: string; href: string; cta: string }[] }) {
  return (
    <section className="bg-paper-soft py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-serif text-2xl font-semibold text-ink md:text-3xl" data-reveal>
          Where to next
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              data-reveal
              style={{ "--d": i * 2 } as React.CSSProperties}
              className="group flex flex-col rounded-2xl bg-white p-6 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-brand/30"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">{item.eyebrow}</span>
              <span className="mt-2 text-lg font-semibold text-ink">{item.title}</span>
              <span className="mt-1.5 text-[15px] leading-relaxed text-ink-muted">{item.body}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
                {item.cta}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
