import Image from "next/image";
import Link from "next/link";
import type { EventFormat, PlanPromptEvent } from "@/lib/events";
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
      <h3 className="mt-4 font-heading text-xl leading-snug font-medium text-ink">{paper.title}</h3>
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
    <span className="rounded-full bg-gold-tint px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold-ink">
      Sample
    </span>
  );
}

/** Webinars are light with a screen icon; anything you attend in person is dark with a map pin. */
const isOnline = (format: EventFormat) => format === "Webinar";

function FormatIcon({ format, className }: { format: EventFormat; className: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isOnline(format) ? (
        <path d="M3 4h14v9.5H3zM7 17h6M10 13.5V17M8.6 6.6v4.3l3.6-2.15z" />
      ) : (
        <path d="M10 18s5.8-5.2 5.8-9.8A5.8 5.8 0 0 0 4.2 8.2C4.2 12.8 10 18 10 18zM10 10.4a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z" />
      )}
    </svg>
  );
}

export function FormatBadge({ format }: { format: EventFormat }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        isOnline(format) ? "bg-lavender text-brand" : "bg-brand-deep text-white"
      }`}
    >
      <FormatIcon format={format} className="size-3.5" />
      {format}
    </span>
  );
}

/** `cover` adds a picture on top: the event's photo, or its date until there are photos. */
export function EventCard({ event, cover = false }: { event: PlanPromptEvent; cover?: boolean }) {
  const past = event.status === "past";
  const online = isOnline(event.format);
  const photo = event.photos?.[0];
  // "Thu 21 Jan 2027"
  const [, day, month, year] = event.dateLabel.split(" ");
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 hover:ring-brand/30"
    >
      {cover && (
        // Decorative: the date is repeated below, and the event's page describes the photo.
        <span aria-hidden="true" className="-mx-6 -mt-6 mb-6 block aspect-[2.2] overflow-hidden">
          {photo ? (
            <Image
              src={photo.src}
              alt=""
              width={photo.width}
              height={photo.height}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <span
              className={`relative flex size-full items-center justify-center gap-4 ${
                online ? "bg-heather text-brand-deep" : "bg-brand-deep text-white"
              }`}
            >
              <FormatIcon format={event.format} className="absolute -right-4 -bottom-6 size-32 opacity-10" />
              <span className="font-heading text-6xl leading-none font-medium">{day}</span>
              <span className="border-l-2 border-current/40 pl-4 font-heading text-xl leading-tight font-medium">
                {month}
                <span className="block text-base font-normal opacity-80">{year}</span>
              </span>
            </span>
          )}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <FormatBadge format={event.format} />
        {event.sample && <SampleBadge />}
      </div>
      <p className="mt-4 text-sm font-semibold text-gold-ink">
        {event.dateLabel} · {event.timeLabel}
      </p>
      <h3 className="mt-1.5 font-heading text-xl leading-snug font-medium text-ink">{event.title}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{event.summary}</p>
      <p className="mt-auto flex items-center gap-1.5 pt-5 text-sm text-ink-muted">
        <FormatIcon format={event.format} className="size-4 shrink-0" />
        {online && !past ? "Join online" : event.location}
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
        <h2 className="font-heading text-2xl font-medium text-ink md:text-3xl" data-reveal>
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
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">{item.eyebrow}</span>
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
