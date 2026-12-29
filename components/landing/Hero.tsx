import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import { ABOUT_URL } from "@/lib/about";
import { SIGNUP_URL, type PageContent } from "@/lib/tiers";
import { DataCard, FamilyCard, FileCard, SignalCard } from "./HeroVisuals";
import { HeroChallenge } from "./HeroChallenge";
import { HeroLandscape } from "./HeroLandscape";
import { Tilt } from "./motion";

const PATTERNS: Record<PageContent["theme"]["heroPattern"], string> = {
  none: "none",
  grid: "linear-gradient(to right, rgb(20 24 43 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(20 24 43 / 0.06) 1px, transparent 1px)",
  glow: "none",
};

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero({ content }: { content: PageContent }) {
  const { hero, theme } = content;
  const dark = theme.heroPattern === "glow";
  const challenge = content.heroVisual === "challenge";

  return (
    <section
      className={`relative isolate overflow-hidden bg-(--hero-bg) text-(--hero-fg) ${challenge ? "hero-intro" : ""}`}
      style={{
        backgroundImage: PATTERNS[theme.heroPattern],
        backgroundSize: theme.heroPattern === "grid" ? "32px 32px" : undefined,
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {challenge && <HeroLandscape />}
      </div>

      <div className="hero-grid mx-auto grid max-w-6xl gap-x-12 px-5 py-14 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Two text blocks, so on phones the challenge can sit between them. */}
        <div className="lg:self-end">
          {challenge ? (
            <IntroTitle headline={hero.headline} />
          ) : (
            <>
              <p
                className={`enter text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-gold" : "text-gold-ink"}`}
                style={step(0)}
              >
                {hero.eyebrow}
              </p>
              <h1
                className="enter mt-5 font-heading text-4xl leading-[1.1] font-medium md:text-[56px]"
                style={step(1)}
              >
                {hero.headline}
              </h1>
              <div className="enter mt-6" style={step(2)}>
                <div className={`grow-x h-0.5 w-24 [animation-delay:600ms] ${dark ? "bg-gold" : "bg-gold-deep"}`} />
              </div>
            </>
          )}
          {hero.lead && (
            <p className="enter mt-6 max-w-xl font-heading text-xl leading-snug font-medium md:text-2xl" style={step(3)}>
              {hero.lead}
            </p>
          )}
        </div>
        <div className="lg:col-start-1 lg:self-start">
          <p
            className={`enter max-w-xl text-lg leading-relaxed text-(--hero-muted) ${challenge ? "mt-8 lg:mt-4" : "mt-6"}`}
            style={step(3)}
          >
            {hero.sub}
          </p>
          <div className="enter mt-9 flex flex-wrap gap-3" style={step(4)}>
            <a
              href={hero.primaryHref ?? SIGNUP_URL}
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
            <span aria-hidden="true">✓</span>
            {hero.note}
          </p>
          {hero.proof && (
            <Link
              href={ABOUT_URL}
              className="enter mt-4 inline-flex items-center gap-3 text-sm font-medium underline-offset-4 hover:underline"
              style={step(6)}
            >
              <Image src={hero.proof.photo} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
              {hero.proof.text}
            </Link>
          )}
        </div>
        <div
          className={`enter hero-visual lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center ${challenge ? "row-start-2 mt-8" : "mt-12"}`}
          style={step(3)}
        >
          {challenge ? (
            <HeroChallenge />
          ) : (
            <TierVisual content={content} />
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * The general page's title. It opens alone in the centre of the hero, word by
 * word, then each line moves to its place on the left (.hero-intro in globals.css).
 * From tablets up it opens as a single row and splits into its lines as it moves;
 * data-row and data-rest give the CSS the text widths it needs to line up that row.
 */
function IntroTitle({ headline }: { headline: string }) {
  const lines = headline.split("\n").map((line) => line.split(" "));
  return (
    <div className="hero-title">
      <h1 className="title-lines font-heading text-4xl leading-[1.1] font-medium md:text-[56px]">
        {lines.map((words, l) => {
          const before = lines.slice(0, l).flat().length;
          return (
            <span
              key={l}
              className="title-line block w-fit"
              data-row={lines.flat().join(" ")}
              style={{ ...step(l), "--rows-up": l - (lines.length - 1) / 2 } as CSSProperties}
            >
              <span className="title-part block w-fit" data-rest={lines.slice(l).flat().join(" ")}>
                {words.map((word, w) => (
                  <Fragment key={w}>
                    <span className="title-word inline-block" style={step(before + w)}>{word}</span>{" "}
                  </Fragment>
                ))}
              </span>
            </span>
          );
        })}
      </h1>
      <div
        className="title-line title-rule-line mt-6 w-fit text-4xl md:text-[56px]"
        style={{ ...step(lines.length), "--rows-up": (lines.length - 1) / 2 } as CSSProperties}
      >
        <div className="title-rule h-0.5 w-24 bg-gold" />
      </div>
    </div>
  );
}

/** The tier-specific hero card (data, file, signal or family), floating and tilting. */
function TierVisual({ content }: { content: PageContent }) {
  const card = {
    data: <DataCard />,
    file: <FileCard />,
    signal: <SignalCard content={content} />,
    family: <FamilyCard content={content} />,
  }[content.heroVisual as Exclude<PageContent["heroVisual"], "challenge">];
  return (
    <div className="relative">
      <div className="animate-float">
        <Tilt>{card}</Tilt>
      </div>
      <p className="mt-3 text-center text-xs text-(--hero-muted)">Illustrative data. Not a real client.</p>
    </div>
  );
}
