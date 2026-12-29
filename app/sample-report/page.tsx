import type { Metadata } from "next";
import Link from "next/link";
import { NextSteps } from "@/components/site/cards";
import { SampleReport } from "@/components/site/SampleReport";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { SAMPLE_REPORT, SAMPLE_REPORT_URL } from "@/lib/sampleReport";
import { SIGNUP_URL } from "@/lib/tiers";

export const metadata: Metadata = {
  title: "Sample report",
  description: "Read a sample Wealth Dharma client report, with notes on how a financial professional could use each result.",
};

const JUMP_LINKS = [
  { href: "#personality", label: "Personality" },
  { href: "#traits", label: "Five traits" },
  { href: "#habits", label: "Habits & resilience" },
  { href: "#next-meeting", label: "Your next meeting" },
];

export default function SampleReportPage() {
  return (
    <SiteShell current={SAMPLE_REPORT_URL}>
      <PageHero eyebrow="Sample report" title="See what your client receives.">
        A Wealth Dharma report for a sample client. Beside each result is a note on how you, the financial professional, could use it.
      </PageHero>

      <div className="bg-paper-soft py-10 md:py-14">
        <div className="mx-auto max-w-5xl px-5">
          <nav aria-label="In this report" className="mb-6 flex flex-wrap gap-2">
            {JUMP_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-ink ring-1 ring-line transition hover:text-brand hover:ring-brand/40"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <SampleReport />
          <p className="mt-4 text-center text-xs text-ink-muted">
            Sample client, for illustration. Financial professional notes are examples and aren&apos;t part of the client&apos;s report.
          </p>
        </div>
      </div>

      <section id="next-meeting" className="scroll-mt-32 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="max-w-2xl font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]" data-reveal>
            What you&apos;d take into {SAMPLE_REPORT.client.split(" ")[0]}&apos;s next meeting
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {SAMPLE_REPORT.takeaways.map((t, i) => (
              <li key={t.title} data-reveal style={{ "--d": i * 2 } as React.CSSProperties} className="border-t-2 border-gold-deep pt-5">
                <h3 className="text-xl font-semibold text-ink">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-muted">{t.body}</p>
              </li>
            ))}
          </ul>
          <Link
            href={SIGNUP_URL}
            className="mt-10 inline-block rounded-lg bg-brand-deep px-6 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            Get started
          </Link>
        </div>
      </section>

      <NextSteps
        items={[
          {
            eyebrow: "Talk to us",
            title: "Ask about this report",
            body: "Tell us about your practice and we'll walk you through how it would work for your clients.",
            href: "/get-started",
            cta: "Send an enquiry",
          },
          {
            eyebrow: "Research",
            title: "Read the thinking behind it",
            body: "Papers on risk, culture and financial behaviour in India.",
            href: "/research",
            cta: "Browse research",
          },
          {
            eyebrow: "Events",
            title: "Join a session",
            body: "Webinars and events for Indian financial professionals and distributors.",
            href: "/events",
            cta: "See events",
          },
        ]}
      />
    </SiteShell>
  );
}
