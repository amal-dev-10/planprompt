import type { Metadata } from "next";
import { NextSteps } from "@/components/site/cards";
import { FounderProfile, TeamCard } from "@/components/site/Founders";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { ABOUT_URL, FOUNDERS, INDEPENDENCE_NOTE, STORY, TEAM, TIMELINE } from "@/lib/about";

export const metadata: Metadata = {
  title: "About us",
  description: "Meet Paul Resnik and Stuart Erskine, the founders of PlanPrompt, and the story behind it.",
};

const headingClass = "max-w-2xl font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]";

export default function AboutPage() {
  return (
    <SiteShell current={ABOUT_URL}>
      <PageHero eyebrow="About us" title="Built by people who understand advice.">
        PlanPrompt combines behavioural science, financial professional experience and Indian market understanding to support clearer
        client conversations.
      </PageHero>

      <section id="founders" className="scroll-mt-32 bg-white pt-16 pb-6 md:pt-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={headingClass}>Our founders</h2>
          <div className="mt-2 divide-y divide-line">
            {FOUNDERS.map((f) => (
              <FounderProfile key={f.name} founder={f} />
            ))}
          </div>
        </div>
      </section>

      <section id="story" className="scroll-mt-32 bg-(--tier-tint) py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={headingClass} data-reveal>
            Why they started PlanPrompt
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {STORY.map((s, i) => (
              <div key={s.title} data-reveal style={{ "--d": i * 2 } as React.CSSProperties}>
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="scroll-mt-32 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={headingClass} data-reveal>
            From measuring risk to understanding people
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
            {TIMELINE.map((t) => (
              <li key={t.year} className="relative border-l-2 border-line pl-6 md:border-t-2 md:border-l-0 md:pt-7 md:pr-8 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[9px] size-4 rounded-full bg-gold-deep ring-4 ring-white md:-top-[9px] md:left-0"
                />
                <p className="font-heading text-2xl font-medium text-ink">{t.year}</p>
                <h3 className="mt-1 text-lg font-semibold text-ink">{t.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-muted">{t.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-3xl text-xs leading-relaxed text-ink-muted">{INDEPENDENCE_NOTE}</p>
        </div>
      </section>

      <section id="team" className="scroll-mt-32 bg-(--tier-tint) py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={`${headingClass} mx-auto text-center text-balance`} data-reveal>
            Depth across behavioural finance, statistics, data science, product and strategy
          </h2>
          {/* Flex rather than grid, so a part-filled last row stays centred. */}
          <ul className="mt-10 flex flex-wrap justify-center gap-6">
            {TEAM.map((m, i) => (
              <li
                key={m.name}
                data-reveal
                style={{ "--d": i % 3 } as React.CSSProperties}
                className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
              >
                <TeamCard member={m} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <NextSteps
        items={[
          {
            eyebrow: "See it first",
            title: "Look at a sample report",
            body: "What a client receives, with notes on how a financial professional could use it.",
            href: "/sample-report",
            cta: "See the report",
          },
          {
            eyebrow: "Research call",
            title: "Share your perspective",
            body: "A one-to-one conversation with the PlanPrompt team about your work with clients.",
            href: "/research-call",
            cta: "Book a call",
          },
          {
            eyebrow: "Start",
            title: "Use it with your clients",
            body: "Create an account yourself, or talk to our team first.",
            href: "/get-started",
            cta: "Get started",
          },
        ]}
      />
    </SiteShell>
  );
}
