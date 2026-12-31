import type { Metadata } from "next";
import { NextSteps } from "@/components/site/cards";
import { ResearchCallBooking } from "@/components/site/ResearchCallBooking";
import { SiteShell } from "@/components/site/SiteShell";
import { UPCOMING_EVENTS } from "@/lib/events";
import { RESEARCH } from "@/lib/research";
import { RESEARCH_CALL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a research call",
  description:
    "A 20–30 minute one-to-one conversation for MFDs and RIAs about investor behaviour, risk profiling and client relationships.",
};

export default function ResearchCallPage() {
  const nextEvent = UPCOMING_EVENTS[0];
  const facts = [
    { label: "Length", value: RESEARCH_CALL.duration },
    { label: "Format", value: RESEARCH_CALL.format },
    { label: "For", value: "MFDs, RIAs and other financial professionals" },
    { label: "Cost", value: "Free, not a sales call" },
  ];

  return (
    <SiteShell current="/research-call">
      <section className="relative isolate overflow-hidden bg-brand-deep text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:py-20 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div className="lg:pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Research call</p>
            <h1 className="mt-4 font-heading text-4xl leading-[1.1] font-medium md:text-5xl">
              A conversation worth having.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-heather">
              Share your perspective on investor behaviour and financial advice in India. Your experience with clients
              shapes the research behind PlanPrompt.
            </p>
            <dl className="mt-8 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10">
              {facts.map((f) => (
                <div key={f.label} className="bg-brand-deep/60 p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-white/60">{f.label}</dt>
                  <dd className="mt-1 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="book" className="scroll-mt-28 rounded-2xl bg-white p-6 text-ink shadow-2xl shadow-black/20 md:p-8">
            <ResearchCallBooking from="research-call-page" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">What we&apos;ll discuss</p>
            <h2 className="mt-3 font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]">
              Your clients, your conversations, your view.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_CALL.topics.map((t, i) => (
              <div key={t.title} className="rounded-2xl bg-paper-soft p-6 ring-1 ring-line">
                <span className="flex size-9 items-center justify-center rounded-full bg-lavender font-heading font-medium text-brand">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink">{t.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-muted">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-soft py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-heading text-3xl font-medium text-ink">Questions</h2>
            <p className="mt-3 text-ink-muted">
              Anything else?{" "}
              <a href="#book" className="font-medium text-brand underline underline-offset-4">
                Book a call
              </a>{" "}
              and ask us directly.
            </p>
          </div>
          <div className="divide-y divide-line rounded-2xl bg-white ring-1 ring-line">
            {RESEARCH_CALL.faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {f.q}
                  <span aria-hidden="true" className="text-xl text-brand transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <NextSteps
        items={[
          {
            eyebrow: "Read first",
            title: RESEARCH[0].title,
            body: "The research these conversations feed into. Free to download.",
            href: `/research/${RESEARCH[0].slug}`,
            cta: "Read summary",
          },
          ...(nextEvent
            ? [
                {
                  eyebrow: "Prefer a group session?",
                  title: nextEvent.title,
                  body: `${nextEvent.dateLabel} · ${nextEvent.location}`,
                  href: `/events/${nextEvent.slug}`,
                  cta: "Register",
                },
              ]
            : []),
          {
            eyebrow: "Ready to try it?",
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
