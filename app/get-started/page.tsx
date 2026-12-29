import type { Metadata } from "next";
import { NextSteps } from "@/components/site/cards";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { UPCOMING_EVENTS } from "@/lib/events";
import { RESEARCH } from "@/lib/research";
import { APP_SIGNUP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get started",
  description: "Start using PlanPrompt today, or talk to our team about a plan for your firm.",
};

const SELF_SERVE_POINTS = [
  "Create your account in a few minutes",
  "Send your first client assessment today",
  "Clients complete it on their phone, no login needed",
];

export default function GetStartedPage() {
  const nextEvent = UPCOMING_EVENTS[0];
  return (
    <SiteShell current="/get-started">
      <PageHero eyebrow="Get started" title="Two ways to start with PlanPrompt.">
        Ready to try it with your clients? Start on your own today. Setting it up for a team or a firm? Tell us about
        your practice and we&apos;ll put together a plan that fits.
      </PageHero>

      <section className="bg-paper-soft py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          {/* Path 1: self-serve, unchanged from today: straight to app sign-up. */}
          <div data-reveal className="rounded-2xl bg-brand-deep p-7 text-white shadow-xl md:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">For individual financial professionals</p>
            <h2 className="mt-3 font-heading text-3xl font-medium">Start now</h2>
            <p className="mt-3 leading-relaxed text-heather">
              Sign up, add your first client and see a full behavioural profile come back.
            </p>
            <ul className="mt-6 space-y-3">
              {SELF_SERVE_POINTS.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="text-heather">✓</span>
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={APP_SIGNUP_URL}
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-brand-deep transition duration-300 hover:-translate-y-0.5 hover:bg-lavender"
            >
              Create your account
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Path 2: talk to the team. */}
          <div id="talk" data-reveal style={{ "--d": 2 } as React.CSSProperties} className="scroll-mt-32 rounded-2xl bg-white p-7 shadow-xl shadow-brand/10 ring-1 ring-line md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">
              For teams, firms and platforms
            </p>
            <h2 className="mt-3 font-heading text-3xl font-medium text-ink">Talk to our team</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">
              Choose the assessments you&apos;re interested in and tell us a little about your practice. We&apos;ll
              come back with a plan for your team, including white-label reports and integrations if you need them.
            </p>
            <div className="mt-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <NextSteps
        items={[
          {
            eyebrow: "Not ready yet?",
            title: RESEARCH[0].title,
            body: "Read the research behind PlanPrompt first. Free to download.",
            href: `/research/${RESEARCH[0].slug}`,
            cta: "Read summary",
          },
          ...(nextEvent
            ? [
                {
                  eyebrow: "Meet the team",
                  title: nextEvent.title,
                  body: `${nextEvent.dateLabel} · ${nextEvent.location}. Ask your questions live.`,
                  href: `/events/${nextEvent.slug}`,
                  cta: "Register",
                },
              ]
            : []),
          {
            eyebrow: "See it first",
            title: "How PlanPrompt works",
            body: "Four steps, from sending the assessment to keeping a clear record.",
            href: "/#how-it-works",
            cta: "See how it works",
          },
        ]}
      />
    </SiteShell>
  );
}
