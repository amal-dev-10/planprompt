import type { Metadata } from "next";
import { EventCard } from "@/components/site/cards";
import { EventUpdates } from "@/components/site/EventForms";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { PAST_EVENTS, UPCOMING_EVENTS, type PlanPromptEvent } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events & webinars",
  description: "Webinars and in-person sessions on behavioural finance and client conversations for Indian financial professionals.",
};

export default function EventsPage() {
  return (
    <SiteShell current="/events">
      <PageHero eyebrow="Events & webinars" title="Conversations shaping financial advice in India.">
        Short, practical sessions with the people behind PlanPrompt and the Indian financial professionals using it. Free to attend.
      </PageHero>

      <section className="bg-paper-soft py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-16 px-5">
          <EventGroup
            id="upcoming"
            title="Upcoming events"
            intro="Save your place at the next session."
            events={UPCOMING_EVENTS}
            empty="No events are scheduled right now. Leave your email below and we'll tell you about the next one."
          />
          {PAST_EVENTS.length > 0 && (
            <EventGroup
              id="past"
              title="Past events"
              intro="Highlights, key takeaways and recordings where available."
              events={PAST_EVENTS}
            />
          )}
        </div>
      </section>

      <section id="updates" className="scroll-mt-28 bg-brand-deep py-14 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div data-reveal>
            <h2 className="font-heading text-2xl font-medium md:text-3xl">Hear about the next event first</h2>
            <p className="mt-2 text-heather">One email when a new event is announced. Nothing else.</p>
          </div>
          <div data-reveal>
            <EventUpdates />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

/** Upcoming and past events share one look, so they read as one programme. */
function EventGroup({
  id,
  title,
  intro,
  events,
  empty,
}: {
  id: string;
  title: string;
  intro: string;
  events: PlanPromptEvent[];
  empty?: string;
}) {
  return (
    <div id={id} className="scroll-mt-32">
      <h2 className="font-heading text-2xl font-medium text-ink md:text-3xl" data-reveal>
        {title}
      </h2>
      <p className="mt-2 text-ink-muted" data-reveal>
        {events.length > 0 ? intro : empty}
      </p>
      {events.length > 0 && (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <div key={e.slug} data-reveal style={{ "--d": i * 2 } as React.CSSProperties}>
              <EventCard event={e} cover />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
