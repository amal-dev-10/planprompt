import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { ADVISERS_URL, BENEFITS, OUTCOMES, STAGES, TRUST_POINTS, TRUST_REASONS } from "@/lib/advisers";
import { APP_SIGNUP_URL } from "@/lib/site";
import { TESTIMONIALS } from "@/lib/tiers";

export const metadata: Metadata = {
  title: "Advisers & MFDs",
  description:
    "Structured discovery and suitability support for Indian financial professionals, distributors and digital wealth platforms.",
};

const TALK_URL = "/get-started#talk";

const eyebrowClass = "text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)";
const headingClass = "mt-3 font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]";
const primaryClass =
  "rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-brand-deep transition duration-300 hover:-translate-y-0.5 hover:bg-lavender";
const secondaryClass =
  "rounded-lg border border-white/30 px-6 py-3.5 text-base font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/5";
const cardClass =
  "h-full rounded-2xl bg-white p-7 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 hover:ring-brand";

export default function AdvisersPage() {
  const testimonial = TESTIMONIALS[0];
  return (
    <SiteShell current={ADVISERS_URL}>
      <PageHero
        eyebrow="For advisers, MFDs & digital wealth platforms"
        title="Support better advice conversations through clearer client understanding."
      >
        <p>
          Structured discovery and suitability support for Indian financial professionals, distributors and digital
          wealth platforms.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={APP_SIGNUP_URL} className={primaryClass}>
            Start your membership
          </a>
          <Link href={TALK_URL} className={secondaryClass}>
            Book a discovery call
          </Link>
        </div>
      </PageHero>

      <section id="why" className="scroll-mt-32 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div data-reveal>
            <p className={eyebrowClass}>Why it works</p>
            <h2 className={headingClass}>From surface-level to structured</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div data-reveal className="rounded-2xl bg-paper-soft p-7 ring-1 ring-line">
              <h3 className="font-heading text-2xl font-medium text-ink-muted">Typical advice</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink-muted">
                Risk scores, product lists, surface conversations.
              </p>
            </div>
            <div
              data-reveal
              style={{ "--d": 2 } as React.CSSProperties}
              className="rounded-2xl bg-(--tier-tint) p-7 ring-1 ring-brand/30"
            >
              <h3 className="font-heading text-2xl font-medium text-brand-deep">PlanPrompt</h3>
              <p className="mt-3 text-lg leading-relaxed text-ink">
                Structured discovery, behavioural finance and Indian market understanding.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-center" data-reveal>
            <ul className="space-y-3 text-lg text-ink">
              {OUTCOMES.map((o) => (
                <li key={o} className="flex gap-3">
                  <span aria-hidden="true" className="text-brand">✓</span>
                  {o}
                </li>
              ))}
            </ul>
            <p className="border-l-2 border-gold-deep pl-6 font-heading text-2xl leading-snug text-ink">
              When clients feel understood, their families gain confidence — and trust grows naturally across
              generations.
            </p>
          </div>
        </div>
      </section>

      <section id="workflow" className="scroll-mt-32 bg-(--tier-tint) py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div data-reveal>
            <p className={eyebrowClass}>In your workflow</p>
            <h2 className={headingClass}>Built for every stage of the relationship</h2>
          </div>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STAGES.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="rounded-2xl bg-white p-5 ring-1 ring-line"
              >
                <span aria-hidden="true" className="block h-0.5 w-8 bg-gold-deep" />
                <h3 className="mt-4 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="benefits" className="scroll-mt-32 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className={eyebrowClass}>Why advisers choose PlanPrompt</p>
            <h2 className={`${headingClass} text-balance`}>Better early conversations, stronger relationships.</h2>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {BENEFITS.map((b, i) => (
              <li key={b.label} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <div className={cardClass}>
                  <h3>
                    <span className="block font-heading text-2xl font-medium text-brand">{b.label}</span>
                    <span className="mt-3 block text-lg leading-snug font-semibold text-ink">{b.title}</span>
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="trust" className="scroll-mt-32 bg-paper-soft py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className={eyebrowClass}>Why advisers trust it</p>
            <h2 className={`${headingClass} text-balance`}>Grounded in behavioural science, built for India.</h2>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {TRUST_REASONS.map((r, i) => (
              <li key={r.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <div className={cardClass}>
                  <span className="flex size-12 items-center justify-center rounded-xl bg-lavender text-brand">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={r.icon} />
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg leading-snug font-semibold text-ink">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul
            className="mt-10 flex flex-col gap-x-8 gap-y-3 font-semibold text-ink md:flex-row md:flex-wrap md:justify-center"
            data-reveal
          >
            {TRUST_POINTS.map((p) => (
              <li key={p} className="flex gap-3">
                <span aria-hidden="true" className="text-success">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <figure className="mx-auto max-w-3xl px-5 text-center" data-reveal>
          <blockquote className="font-heading text-2xl leading-snug text-ink md:text-3xl">
            “{testimonial.quote}”
          </blockquote>
          <figcaption className="mt-8 flex items-center justify-center gap-4 text-left text-sm text-ink-muted">
            <Image
              src="/testimonials/ravi-kumar-achar.jpg"
              alt=""
              width={64}
              height={64}
              className="size-16 rounded-full object-cover"
            />
            <span>
              <span className="block text-base font-semibold text-ink">{testimonial.name}</span>
              {testimonial.role}
            </span>
          </figcaption>
        </figure>
      </section>

      <section className="bg-white pb-24">
        <div className="mx-auto max-w-6xl px-5" data-reveal="scale">
          <div className="rounded-2xl bg-brand-deep px-8 py-16 text-center text-white md:px-16">
            <h2 className="mx-auto max-w-2xl font-heading text-3xl leading-tight font-medium md:text-4xl">
              Start more meaningful client conversations
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={APP_SIGNUP_URL} className={primaryClass}>
                Experience PlanPrompt
              </a>
              <Link href={TALK_URL} className={secondaryClass}>
                Talk to our team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
