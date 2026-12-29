import type { Metadata } from "next";
import { Bookshelf } from "@/components/site/Bookshelf";
import { NextSteps } from "@/components/site/cards";
import { ResearchCallBand } from "@/components/site/ResearchCallBand";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { UPCOMING_EVENTS } from "@/lib/events";
import { RESEARCH } from "@/lib/research";
import { QUIZ_URL } from "@/lib/tiers";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Practical research, guides and perspectives on behavioural finance, risk and the future of advice, developed for the Indian market.",
};

export default function ResearchPage() {
  const nextEvent = UPCOMING_EVENTS[0];
  return (
    <SiteShell current="/research">
      {/* \u2011 is a hyphen that never breaks across lines. */}
      <PageHero
        eyebrow="Insights & research"
        title={"Research for Indian financial professionals who want to build long\u2011term client relationships."}
      >
        Practical research, guides and perspectives on behavioural finance, risk and the future of advice, developed
        for the Indian market. Read the summaries here and download the full papers free.
      </PageHero>

      <section className="bg-paper-soft py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5" data-reveal>
          <Bookshelf
            books={RESEARCH.map((p) => ({
              slug: p.slug,
              title: p.title,
              spineTitle: p.spineTitle,
              kind: p.kind,
              subtitle: p.subtitle,
              audience: p.audience,
              color: p.color,
            }))}
          />
          <div className="mt-14">
            <ResearchCallBand from="research" heading="Help shape the next paper: share your experience in a research call." />
          </div>
        </div>
      </section>

      <NextSteps
        items={[
          ...(nextEvent
            ? [
                {
                  eyebrow: "Next event",
                  title: nextEvent.title,
                  body: `${nextEvent.dateLabel} · ${nextEvent.location}. Discuss the research with the team behind it.`,
                  href: `/events/${nextEvent.slug}`,
                  cta: "Register",
                },
              ]
            : []),
          {
            eyebrow: "Try it yourself",
            title: "Discover your financial personality",
            body: "See the 16 archetypes your clients map to, and find the one that sounds like you.",
            href: QUIZ_URL,
            cta: "Start",
          },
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
