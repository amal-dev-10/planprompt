import Image from "next/image";
import Link from "next/link";
import { ABOUT_URL } from "@/lib/about";
import { SIGNUP_URL, type PageContent } from "@/lib/tiers";
import { DataCard, FamilyCard, FileCard, SignalCard } from "./HeroVisuals";
import { HeroChallenge } from "./HeroChallenge";
import { HeroLandscape } from "./HeroLandscape";

const PATTERNS: Record<PageContent["theme"]["heroPattern"], string> = {
  none: "none",
  grid: "linear-gradient(to right, rgb(20 24 43 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(20 24 43 / 0.06) 1px, transparent 1px)",
  glow: "none",
};

export function Hero({ content }: { content: PageContent }) {
  const { hero, theme } = content;
  const dark = theme.heroPattern === "glow";
  const challenge = content.heroVisual === "challenge";

  return (
    <section
      className="relative isolate overflow-hidden bg-(--hero-bg) text-(--hero-fg)"
      style={{
        backgroundImage: PATTERNS[theme.heroPattern],
        backgroundSize: theme.heroPattern === "grid" ? "32px 32px" : undefined,
      }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {challenge && <HeroLandscape />}
      </div>

      <div className="mx-auto grid max-w-6xl gap-x-12 px-5 py-14 md:py-24 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Two text blocks, so on phones the challenge can sit between them. */}
        <div className="lg:self-end">
          {!challenge && (
            <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-gold" : "text-gold-ink"}`}>
              {hero.eyebrow}
            </p>
          )}
          <h1 className={`font-heading text-4xl leading-[1.1] font-medium whitespace-pre-line md:text-[56px] ${challenge ? "" : "mt-5"}`}>
            {hero.headline}
          </h1>
          <div className={`grow-x mt-6 h-0.5 w-24 ${challenge || dark ? "bg-gold" : "bg-gold-deep"}`} />
          {hero.lead && (
            <p className="mt-6 max-w-xl font-heading text-xl leading-snug font-medium md:text-2xl">
              {hero.lead}
            </p>
          )}
        </div>
        <div className="lg:col-start-1 lg:self-start">
          <p
            className={`max-w-xl text-lg leading-relaxed text-(--hero-muted) ${challenge ? "mt-8 lg:mt-4" : "mt-6"}`}
          >
            {hero.sub}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={hero.primaryHref ?? SIGNUP_URL}
              className="group rounded-lg bg-(--hero-btn-bg) px-6 py-3.5 font-semibold text-(--hero-btn-fg) shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              {hero.primaryCta}
              <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
            <a
              href={hero.secondaryHref}
              className="rounded-lg border border-current/25 px-6 py-3.5 font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-current/60 hover:bg-current/5"
            >
              {hero.secondaryCta}
            </a>
          </div>
          <p
            className="mt-5 flex items-center gap-2 text-sm text-(--hero-muted)"
          >
            <span aria-hidden="true">✓</span>
            {hero.note}
          </p>
          {hero.proof && (
            <Link
              href={ABOUT_URL}
              className="mt-4 inline-flex items-center gap-3 text-sm font-medium underline-offset-4 hover:underline"
            >
              <Image src={hero.proof.photo} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
              {hero.proof.text}
            </Link>
          )}
        </div>
        <div
          className={`glide-in lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-center ${challenge ? "row-start-2 mt-8" : "mt-12"}`}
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

/** The tier-specific hero card (data, file, signal or family). Its chart draws once, then stays still. */
function TierVisual({ content }: { content: PageContent }) {
  const card = {
    data: <DataCard />,
    file: <FileCard />,
    signal: <SignalCard content={content} />,
    family: <FamilyCard content={content} />,
  }[content.heroVisual as Exclude<PageContent["heroVisual"], "challenge">];
  return (
    <div>
      {card}
      <p className="mt-3 text-center text-xs text-(--hero-muted)">Illustrative data. Not a real client.</p>
    </div>
  );
}
