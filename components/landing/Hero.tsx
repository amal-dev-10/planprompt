import type { CSSProperties } from "react";
import { SIGNUP_URL, type PageContent } from "@/lib/tiers";
import { DataCard, FamilyCard, FileCard, SignalCard } from "./HeroVisuals";
import { CountUp, Tilt } from "./motion";

const PATTERNS: Record<PageContent["theme"]["heroPattern"], string> = {
  none: "none",
  grid: "linear-gradient(to right, rgb(20 24 43 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(20 24 43 / 0.06) 1px, transparent 1px)",
  glow: "none",
};

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero({ content }: { content: PageContent }) {
  const { hero, theme } = content;
  const dark = theme.heroPattern === "glow";

  return (
    <section
      className="relative isolate overflow-hidden bg-(--hero-bg) text-(--hero-fg)"
      style={{
        backgroundImage: PATTERNS[theme.heroPattern],
        backgroundSize: theme.heroPattern === "grid" ? "32px 32px" : undefined,
      }}
    >
      {/* Slowly drifting colour blobs behind the content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className={`animate-drift absolute -top-32 right-[-10%] size-[520px] rounded-full blur-3xl ${
            dark ? "bg-violet-500/35" : "bg-(--tier-accent)/12"
          }`}
        />
        <div
          className={`animate-drift absolute -bottom-40 left-[-8%] size-[420px] rounded-full blur-3xl [animation-delay:-6s] ${
            dark ? "bg-amber-500/15" : "bg-gold/15"
          }`}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p
            className="enter text-xs font-semibold uppercase tracking-[0.2em] text-gold"
            style={step(0)}
          >
            {hero.eyebrow}
          </p>
          <h1
            className="enter mt-5 font-serif text-4xl leading-[1.1] font-semibold md:text-[56px]"
            style={step(1)}
          >
            {hero.headline}
          </h1>
          <div className="enter mt-6" style={step(2)}>
            <div className="grow-x h-1 w-24 rounded bg-gold [animation-delay:600ms]" />
          </div>
          {hero.lead && (
            <p className="enter mt-6 max-w-xl font-serif text-xl leading-snug font-medium md:text-2xl" style={step(3)}>
              {hero.lead}
            </p>
          )}
          <p
            className={`enter max-w-xl text-lg leading-relaxed text-(--hero-muted) ${hero.lead ? "mt-4" : "mt-6"}`}
            style={step(3)}
          >
            {hero.sub}
          </p>
          <div className="enter mt-9 flex flex-wrap gap-3" style={step(4)}>
            <a
              href={SIGNUP_URL}
              className="group relative overflow-hidden rounded-lg bg-(--hero-btn-bg) px-6 py-3.5 font-semibold text-(--hero-btn-fg) shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              {/* Light sweep on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 transition-transform duration-700 ease-out group-hover:translate-x-[450%]"
              />
              <span className="relative">
                {hero.primaryCta}
                <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </a>
            <a
              href={hero.secondaryHref}
              className="rounded-lg border border-current/25 px-6 py-3.5 font-semibold transition duration-300 hover:-translate-y-0.5 hover:border-current/60 hover:bg-current/5"
            >
              {hero.secondaryCta}
            </a>
          </div>
          <p
            className="enter mt-5 flex items-center gap-2 text-sm text-(--hero-muted)"
            style={step(5)}
          >
            <span className="text-emerald-500" aria-hidden="true">✓</span>
            {hero.note}
          </p>
        </div>
        <div className="enter" style={step(3)}>
          {content.heroVisual === "profile" ? (
            <ProfilePreview content={content} />
          ) : (
            <TierVisual content={content} />
          )}
        </div>
      </div>
    </section>
  );
}

/** The tier-specific hero card (data, file, signal or family), floating and tilting like the profile card. */
function TierVisual({ content }: { content: PageContent }) {
  const card = {
    data: <DataCard />,
    file: <FileCard />,
    signal: <SignalCard content={content} />,
    family: <FamilyCard content={content} />,
  }[content.heroVisual as Exclude<PageContent["heroVisual"], "profile">];
  return (
    <div id="sample" className="relative scroll-mt-32">
      <div className="animate-float">
        <Tilt>{card}</Tilt>
      </div>
      <p className="mt-3 text-center text-xs text-(--hero-muted)">Illustrative data. Not a real client.</p>
    </div>
  );
}

/** Mock client profile card: a preview of what the adviser gets. */
function ProfilePreview({ content }: { content: PageContent }) {
  const c = content.sampleClient;
  const rows = [
    { label: "Core value", value: c.value },
    { label: "Top priority", value: c.priority },
    { label: "Decision style", value: c.decisionStyle },
  ];
  return (
    <div id="sample" className="relative scroll-mt-32">
      <div className="animate-float">
        <Tilt>
          <div className="rounded-2xl border border-line bg-white p-6 text-ink shadow-2xl shadow-black/15 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  Client profile
                </p>
                <p className="mt-1 text-lg font-semibold">{c.name}</p>
              </div>
              <span className="rounded-full bg-(--tier-tint) px-3 py-1 text-xs font-semibold text-(--tier-accent-ink)">
                {c.archetype}
              </span>
            </div>

            <div className="mt-6">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium">Risk tolerance</span>
                <span className="text-ink-muted">
                  {c.riskLabel} · <CountUp value={c.risk} />
                  /100
                </span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-paper-soft ring-1 ring-line">
                <div
                  className="grow-x h-full rounded-full bg-(--tier-accent) [animation-delay:700ms] [animation-duration:1.4s]"
                  style={{ width: `${c.risk}%` }}
                />
              </div>
            </div>

            <dl className="mt-6 divide-y divide-line border-y border-line">
              {rows.map((r, i) => (
                <div
                  key={r.label}
                  className="enter flex justify-between gap-4 py-3 text-sm"
                  style={step(6 + i)}
                >
                  <dt className="text-ink-muted">{r.label}</dt>
                  <dd className="text-right font-medium">{r.value}</dd>
                </div>
              ))}
            </dl>

            <div className="enter mt-5 rounded-xl bg-(--tier-tint) p-4" style={step(9)}>
              <p className="text-xs font-semibold uppercase tracking-wider text-(--tier-accent-ink)">
                Adviser note
              </p>
              <p className="mt-1 text-sm leading-relaxed">{c.adviserNote}</p>
            </div>
          </div>
        </Tilt>
      </div>
      <p className="mt-3 text-center text-xs text-(--hero-muted)">
        Illustrative profile. Not a real client.
      </p>
    </div>
  );
}
