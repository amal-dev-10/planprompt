import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FormatBadge, NextSteps, SampleBadge } from "@/components/site/cards";
import { EventRegistration } from "@/components/site/EventForms";
import { SiteShell } from "@/components/site/SiteShell";
import { EVENTS, getEvent } from "@/lib/events";
import { RESEARCH } from "@/lib/research";

// The whole page depends on the slug, and every slug is prerendered at build
// time (below), so allowing the navigation to block costs nothing.
export const instant = false;

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const event = getEvent((await params).slug);
  if (!event) return {};
  return { title: event.title, description: event.summary, openGraph: { title: event.title, description: event.summary } };
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const event = getEvent((await params).slug);
  if (!event) notFound();
  const past = event.status === "past";

  const facts = [
    { label: "Date", value: event.dateLabel },
    { label: "Time", value: event.timeLabel },
    { label: "Where", value: event.location },
    { label: "Format", value: event.format },
  ];

  return (
    <SiteShell current="/events">
      <section className="bg-paper-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:py-20 lg:grid-cols-[1.25fr_0.75fr]">
          <article>
            <Link href="/events" className="text-sm font-medium text-ink-muted transition hover:text-ink">
              ← All events
            </Link>
            <div className="enter mt-6 flex flex-wrap items-center gap-2">
              <FormatBadge format={event.format} />
              {past && <span className="rounded-full bg-line px-2.5 py-1 text-xs font-semibold text-ink-muted">Past event</span>}
              {event.sample && <SampleBadge />}
            </div>
            <h1 className="enter mt-4 font-heading text-4xl leading-[1.1] font-medium text-ink md:text-5xl" style={{ "--i": 1 } as React.CSSProperties}>
              {event.title}
            </h1>
            <p className="enter mt-4 text-xl leading-relaxed text-ink-muted" style={{ "--i": 2 } as React.CSSProperties}>
              {event.summary}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="bg-white p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{f.label}</dt>
                  <dd className="mt-1 font-medium text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-ink">
              {event.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {event.agenda.length > 0 && (
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-ink">Agenda</h2>
                <ol className="mt-4 space-y-3">
                  {event.agenda.map((item, i) => (
                    <li key={item} className="flex gap-3 text-ink">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lavender text-sm font-semibold text-brand">
                        {i + 1}
                      </span>
                      <span className="pt-0.5">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {event.takeaways && (
              <div className="mt-10 rounded-2xl bg-white p-6 ring-1 ring-line">
                <h2 className="text-lg font-semibold text-ink">Key takeaways</h2>
                <ul className="mt-4 space-y-3">
                  {event.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 text-ink">
                      <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-gold-deep" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {event.audienceQuestion && (
              <div className="mt-10 rounded-2xl bg-white p-6 ring-1 ring-line md:p-8">
                <h2 className="text-sm font-semibold text-gold-ink">A question from the room</h2>
                <p className="mt-3 font-heading text-xl leading-snug font-medium text-ink md:text-2xl">
                  {event.audienceQuestion.question}
                </p>
                <div className="mt-5 space-y-4 leading-relaxed text-ink-muted">
                  {event.audienceQuestion.answer.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            )}

            {event.photos && (
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-ink">Photos</h2>
                {/* Landscape photos sit two to a row; portrait ones two, then three on wider screens. */}
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-6">
                  {event.photos.map((p) => {
                    const wide = p.width > p.height;
                    return (
                      <li key={p.src} className={wide ? "col-span-2 sm:col-span-3" : "sm:col-span-2"}>
                        <Image
                          src={p.src}
                          alt={p.alt}
                          width={p.width}
                          height={p.height}
                          sizes={wide ? "(min-width: 640px) 350px, 100vw" : "(min-width: 640px) 230px, 50vw"}
                          className={`w-full rounded-xl object-cover ${wide ? "aspect-[2.2]" : "aspect-[9/10]"}`}
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {event.thanks && (
              <div className="mt-10 space-y-4 text-[17px] leading-relaxed text-ink">
                <h2 className="text-lg font-semibold">Thank you</h2>
                {event.thanks.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            )}

            {event.speakers.length > 0 && (
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-ink">Speakers</h2>
                <ul className="mt-4 flex flex-wrap gap-4">
                  {event.speakers.map((s) => (
                    <li key={s.name} className="flex items-center gap-3 rounded-xl bg-white p-3 pr-5 ring-1 ring-line">
                      <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brand-deep font-semibold text-white">
                        {s.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block font-medium text-ink">{s.name}</span>
                        <span className="block text-sm text-ink-muted">{s.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-white p-6 shadow-xl shadow-brand/10 ring-1 ring-line md:p-7">
              {past ? (
                <div>
                  <h2 className="font-heading text-2xl font-medium text-ink">This event has finished</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {event.recordingUrl
                      ? "Watch the recording, then join the next session."
                      : "Leave your email to hear about the next session."}
                  </p>
                  <a
                    href={event.recordingUrl ?? "/events#updates"}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-lg bg-brand-deep px-6 py-3.5 font-semibold text-white transition hover:brightness-110"
                  >
                    {event.recordingUrl ? "Watch the recording" : "Get event updates"}
                  </a>
                </div>
              ) : (
                <EventRegistration event={event} />
              )}
            </div>
          </aside>
        </div>
      </section>

      <NextSteps
        items={[
          ...RESEARCH.slice(0, 2).map((p) => ({
            eyebrow: past ? p.kind : `Before you join · ${p.kind}`,
            title: p.title,
            body: p.subtitle,
            href: `/research/${p.slug}`,
            cta: "Read summary",
          })),
          {
            eyebrow: "Put it into practice",
            title: "Get started with PlanPrompt",
            body: "Start on your own today, or talk to us about a plan for your firm.",
            href: "/get-started",
            cta: "Get started",
          },
        ]}
      />
    </SiteShell>
  );
}
