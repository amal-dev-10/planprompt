import type { CSSProperties } from "react";
import { RESEARCH } from "@/lib/research";
import { SIGNUP_URL, STEPS, type PageContent } from "@/lib/tiers";
import { DimensionExplorer } from "./DimensionExplorer";
import { Logo } from "./Header";
import { SameScoreDemo } from "./SameScoreDemo";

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
    <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-ink md:text-[42px]">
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
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionIntro eyebrow="The problem" heading="A risk score tells you how much risk. Not why.">
          Two clients with the same score can want completely different things
          from their money, and react in opposite ways when the Sensex falls 10%.
          Watch what the score leaves out.
        </SectionIntro>
        <div className="mt-12" data-reveal style={d(2)}>
          <SameScoreDemo />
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
        <SectionIntro eyebrow="How it works" heading="From first meeting to clear profile in three steps" />
        <div className="relative mt-14">
          {/* Track line that draws itself across the steps */}
          <div aria-hidden="true" className="absolute inset-x-0 top-6 hidden h-0.5 bg-line md:block" />
          <div
            aria-hidden="true"
            data-reveal="draw"
            className="absolute inset-x-0 top-6 hidden h-0.5 bg-(--tier-accent) md:block"
            style={d(2)}
          />
          <ol className="grid gap-10 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} data-reveal style={d(2 + i * 3)}>
                <div className="group">
                  <span className="relative flex size-12 items-center justify-center rounded-full bg-(--tier-accent) font-serif text-lg font-semibold text-white ring-8 ring-white transition-transform duration-300 group-hover:scale-110">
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

export function Testimonial({ content }: { content: PageContent }) {
  const t = content.testimonial;
  return (
    <section className="bg-white py-20 md:py-28">
      <figure className="mx-auto max-w-3xl px-5 text-center">
        <span
          aria-hidden="true"
          data-reveal="scale"
          className="block font-serif text-8xl leading-none text-gold"
        >
          “
        </span>
        <blockquote
          data-reveal
          style={d(2)}
          className="font-serif text-2xl leading-snug text-ink md:text-3xl"
        >
          {t.quote}
        </blockquote>
        <figcaption data-reveal style={d(4)} className="mt-6 text-sm text-ink-muted">
          {t.attribution}
        </figcaption>
      </figure>
    </section>
  );
}

export function Cta({ content }: { content: PageContent }) {
  const c = content.cta;
  return (
    <section id="get-started" className="scroll-mt-32 bg-white pb-24">
      <div className="mx-auto max-w-6xl px-5" data-reveal="scale">
        <div className="animate-gradient relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(120deg,#2a1b54,#4a2a9a,#2a1b54,#5b34d6)] px-8 py-16 text-center text-white md:px-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="animate-drift absolute -top-20 -left-16 size-64 rounded-full bg-gold/25 blur-3xl" />
            <div className="animate-drift absolute -right-10 -bottom-24 size-72 rounded-full bg-violet-400/30 blur-3xl [animation-delay:-8s]" />
          </div>
          <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight font-semibold md:text-4xl">
            {c.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[#d9d3f2]">{c.sub}</p>
          <a
            href={SIGNUP_URL}
            className="group animate-pulse-ring mt-8 inline-flex items-center gap-2 rounded-lg bg-gold px-7 py-3.5 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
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
      { href: "/sample-report", label: "Sample report" },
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
    <footer className="border-t border-line bg-paper-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-6 md:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-ink-muted">
            Behavioural finance for Indian financial advisers.
          </p>
        </div>
        {FOOTER_LINKS.map((col) => (
          <div key={col.heading}>
            <p className="text-sm font-semibold text-ink">{col.heading}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {col.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-ink-muted transition hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-10">
        <p className="max-w-2xl border-t border-line pt-6 text-xs leading-relaxed text-ink-muted">
          PlanPrompt is a client-profiling tool for financial professionals. It
          does not provide investment advice. Recommendations remain the
          responsibility of the registered adviser.
          <br />© PlanPrompt
        </p>
      </div>
    </footer>
  );
}
