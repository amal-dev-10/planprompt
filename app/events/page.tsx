import type { Metadata } from "next";
import { EventCard } from "@/components/site/cards";
import { EventUpdates } from "@/components/site/EventForms";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { PAST_EVENTS, UPCOMING_EVENTS } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events & webinars",
  description: "Webinars and in-person sessions on behavioural finance and client conversations for Indian advisers.",
};

export default function EventsPage() {
  return (
    <SiteShell current="/events">
      <PageHero eyebrow="Events & webinars" title="Conversations shaping financial advice in India.">
        Short, practical sessions with the people behind PlanPrompt and the advisers using it. Free to attend.
      </PageHero>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-serif text-2xl font-semibold text-ink md:text-3xl" data-reveal>
            Upcoming
          </h2>
          {UPCOMING_EVENTS.length > 0 ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {UPCOMING_EVENTS.map((e, i) => (
                <div key={e.slug} data-reveal style={{ "--d": i * 2 } as React.CSSProperties}>
                  <EventCard event={e} />
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-ink-muted">
              No events are scheduled right now. Leave your email below and we&apos;ll tell you about the next one.
            </p>
          )}
        </div>
      </section>

      <section id="updates" className="scroll-mt-28 bg-brand-deep py-14 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div data-reveal>
            <h2 className="font-serif text-2xl font-semibold md:text-3xl">Hear about the next event first</h2>
            <p className="mt-2 text-[#cbc4e8]">One email when a new event is announced. Nothing else.</p>
          </div>
          <div data-reveal>
            <EventUpdates />
          </div>
        </div>
      </section>

      {PAST_EVENTS.length > 0 && (
        <section id="past" className="scroll-mt-28 bg-paper-soft py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-serif text-2xl font-semibold text-ink md:text-3xl" data-reveal>
              Past events
            </h2>
            <p className="mt-2 text-ink-muted" data-reveal>
              Highlights, key takeaways and recordings where available.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PAST_EVENTS.map((e, i) => (
                <div key={e.slug} data-reveal style={{ "--d": i * 2 } as React.CSSProperties}>
                  <EventCard event={e} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
