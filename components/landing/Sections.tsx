import type { CSSProperties } from "react";
import { FAQS } from "@/lib/faqs";
import { RESEARCH } from "@/lib/research";
import { SIGNUP_URL, STEPS, type PageContent } from "@/lib/tiers";
import { DimensionExplorer } from "./DimensionExplorer";
import { Logo } from "./Header";
import { MarketFallGraph } from "./MarketFallGraph";
import { SameScoreDemo } from "./SameScoreDemo";
import { TestimonialSlides } from "./TestimonialSlides";

/** Stagger index for [data-reveal] elements (steps of 90ms). */
const d = (n: number) => ({ "--d": n }) as CSSProperties;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">
      {children}
    </p>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]">
      {children}
    </h2>
  );
}

function SectionIntro({
  eyebrow,
  heading,
  children,
}: {
  eyebrow: string;
  heading: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-2xl" data-reveal>
      <Eyebrow>{eyebrow}</Eyebrow>
      <Heading>{heading}</Heading>
      {children && <p className="mt-4 text-lg leading-relaxed text-ink-muted">{children}</p>}
    </div>
  );
}

/** "A risk score isn't a person", told through the interactive demo. */
export function Problem() {
  return (
    <section id="problem" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionIntro eyebrow="The problem" heading="A risk score tells you how much risk. Not why.">
          Two clients with the same score can want completely different things
          from their money, and react in opposite ways when the Sensex falls 20%.
          Watch what the score leaves out.
        </SectionIntro>
        <div className="mt-12" data-reveal style={d(2)}>
          <SameScoreDemo />
        </div>
        <div className="mt-16 md:mt-20" data-reveal>
          <MarketFallGraph />
        </div>
      </div>
    </section>
  );
}

export function Dimensions() {
  return (
    <section className="bg-paper-soft py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionIntro eyebrow="Four dimensions" heading="The whole person, in one structured view">
          Click through each dimension to see what PlanPrompt asks and what you
          get back.
        </SectionIntro>
        <div className="mt-12" data-reveal style={d(2)}>
          <DimensionExplorer />
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-32 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionIntro eyebrow="How it works" heading="From assessment to clear record in four steps" />
        <div className="relative mt-14">
          {/* Track line that draws itself across the steps */}
          <div aria-hidden="true" className="absolute inset-x-0 top-6 hidden h-0.5 bg-line lg:block" />
          <div
            aria-hidden="true"
            data-reveal="draw"
            className="absolute inset-x-0 top-6 hidden h-0.5 bg-(--tier-accent) lg:block"
            style={d(2)}
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} data-reveal style={d(2 + i * 3)}>
                <div className="group">
                  <span className="relative flex size-12 items-center justify-center rounded-full bg-(--tier-accent) font-heading text-lg font-medium text-white ring-8 ring-white transition-transform duration-300 group-hover:scale-110">
                    {i + 1}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** The main personalised section: benefits written for this tier. */
export function ForYou({ content }: { content: PageContent }) {
  const f = content.forYou;
  if (!f) return null;
  return (
    <section id="for-you" className="scroll-mt-32 bg-(--tier-tint) py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-36 lg:self-start" data-reveal="left">
          <Eyebrow>{f.eyebrow}</Eyebrow>
          <Heading>{f.heading}</Heading>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{f.intro}</p>
        </div>
        <div className="space-y-4">
          {f.points.map((p, i) => (
            <div key={p.title} data-reveal style={d(1 + i * 2)}>
              <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-(--tier-accent)/10 hover:ring-(--tier-accent)/30">
                {/* Accent bar slides in on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-(--tier-accent) transition-transform duration-300 group-hover:scale-y-100"
                />
                <h3 className="flex items-center gap-3 text-lg font-semibold">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-(--tier-tint) text-sm font-semibold text-(--tier-accent-ink) transition-colors duration-300 group-hover:bg-(--tier-accent) group-hover:text-white">
                    {i + 1}
                  </span>
                  {p.title}
                </h3>
                <p className="mt-2 pl-11 leading-relaxed text-ink-muted">{p.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5">
        <div className="text-center" data-reveal>
          <Heading>Testimonials</Heading>
        </div>
        <div className="mt-10" data-reveal style={d(2)}>
          <TestimonialSlides />
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center" data-reveal>
          <Eyebrow>Frequently asked questions</Eyebrow>
          <Heading>The things financial professionals actually ask.</Heading>
        </div>
        <div className="mt-10 divide-y divide-line rounded-2xl bg-white ring-1 ring-line" data-reveal style={d(2)}>
          {FAQS.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                {f.q}
                <span
                  aria-hidden="true"
                  className="text-xl text-(--tier-accent-ink) transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Cta({ content }: { content: PageContent }) {
  const c = content.cta;
  return (
    <section id="get-started" className="scroll-mt-32 bg-white pb-24">
      <div className="mx-auto max-w-6xl px-5" data-reveal="scale">
        <div className="rounded-2xl bg-brand-deep px-8 py-16 text-center text-white md:px-16">
          <h2 className="mx-auto max-w-2xl font-heading text-3xl leading-tight font-medium md:text-4xl">
            {c.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-heather">{c.sub}</p>
          <a
            href={SIGNUP_URL}
            className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-brand-deep transition duration-300 hover:-translate-y-0.5 hover:bg-lavender"
          >
            {c.button}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINKS = [
  {
    heading: "PlanPrompt",
    links: [
      { href: "/#how-it-works", label: "How it works" },
      { href: "/advisers-mfds", label: "Advisers & MFDs" },
      { href: "/sample-report", label: "Sample report" },
      { href: "/pricing", label: "Pricing" },
      { href: "/about-us", label: "About us" },
      { href: "/#archetypes", label: "Archetypes" },
      { href: "/get-started", label: "Get started" },
    ],
  },
  {
    heading: "Research",
    links: [
      { href: "/research", label: "All research" },
      { href: "/research-call", label: "Book a research call" },
      ...RESEARCH.slice(0, 2).map((p) => ({ href: `/research/${p.slug}`, label: p.title })),
    ],
  },
  {
    heading: "Events",
    links: [
      { href: "/events", label: "Upcoming events" },
      { href: "/events#past", label: "Past events" },
      { href: "/events#updates", label: "Get event updates" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-6 md:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div>
          <Logo reversed />
          <p className="mt-3 max-w-xs text-sm text-white/75">
            Behavioural finance for Indian financial professionals.
          </p>
        </div>
        {FOOTER_LINKS.map((col) => (
          <div key={col.heading}>
            <p className="text-sm font-semibold text-white">{col.heading}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-white/75 transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10">
        <p className="max-w-2xl border-t border-white/15 pt-6 text-xs leading-relaxed text-white/75">
          PlanPrompt is a client-profiling tool for financial professionals. It
          does not provide investment advice. Recommendations remain the
          responsibility of the registered adviser.
          <br />© PlanPrompt
        </p>
      </div>
    </footer>
  );
}
