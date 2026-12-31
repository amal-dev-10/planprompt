import type { Metadata } from "next";
import { NextSteps } from "@/components/site/cards";
import { FounderProfile, TeamCard } from "@/components/site/Founders";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { ABOUT_URL, FOUNDERS, INDEPENDENCE_NOTE, PURPOSE, STORY, TEAM, VALUES } from "@/lib/about";

export const metadata: Metadata = {
  title: "About us",
  description: "Meet Paul Resnik and Stuart Erskine, the founders of PlanPrompt, and the story behind it.",
};

const headingClass = "max-w-2xl font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]";

export default function AboutPage() {
  return (
    <SiteShell current={ABOUT_URL}>
      <PageHero eyebrow="Our story" title="Built on the belief that good advice starts with better client understanding.">
        PlanPrompt combines behavioural science, financial professional experience and Indian market understanding to support clearer
        client conversations.
      </PageHero>

      <section id="story" className="scroll-mt-32 bg-white py-16 md:py-24">
        <ol className="mx-auto max-w-3xl space-y-10 px-5">
          {STORY.map((s, i) => (
            <li key={s.title} className="flex gap-5">
              <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-deep font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <h2 className="font-heading text-2xl font-medium text-ink">{s.title}</h2>
                <p className="mt-2 text-lg leading-relaxed text-ink-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="founders" className="scroll-mt-32 bg-(--tier-tint) pt-16 pb-10 md:pt-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={headingClass}>Our founders</h2>
          <div className="mt-2 divide-y divide-line">
            {FOUNDERS.map((f) => (
              <FounderProfile key={f.name} founder={f} />
            ))}
          </div>
          <p className="text-xs leading-relaxed text-ink-muted">{INDEPENDENCE_NOTE}</p>
        </div>
      </section>

      <section id="mission" className="scroll-mt-32 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={headingClass}>Our mission and values</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {PURPOSE.map((p) => (
              <li key={p.title} className="rounded-2xl bg-paper-soft p-7 ring-1 ring-line">
                <h3 className="font-heading text-2xl font-medium text-brand-deep">{p.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink">{p.body}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 font-heading text-2xl font-medium text-ink">Values</h3>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg leading-relaxed text-ink-muted marker:text-brand">
            {VALUES.map((v) => (
              <li key={v.title}>
                <strong className="font-semibold text-ink">{v.title}.</strong> {v.body}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="team" className="scroll-mt-32 bg-(--tier-tint) py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className={`${headingClass} mx-auto text-center`}>Our team</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg leading-relaxed text-balance text-ink-muted">
            Depth across behavioural finance, statistics, data science, product and strategy
          </p>
          {/* Flex rather than grid, so a part-filled last row stays centred. */}
          <ul className="mt-10 flex flex-wrap justify-center gap-6">
            {TEAM.map((m) => (
              <li
                key={m.name}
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
