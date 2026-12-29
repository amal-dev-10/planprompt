import type { CSSProperties } from "react";
import { AnimalIcon } from "@/components/Brand";
import { QUIZ_URL, TIER_GROUPS, type TierGroup, type TierSlug } from "@/lib/tiers";

const CARD_STYLES: Record<TierGroup["card"], string> = {
  gold: "bg-gold-deep text-white",
  orchid: "bg-brand text-white",
  white: "bg-white text-brand-deep",
  heather: "bg-heather text-brand-deep",
};

/**
 * "Wealth Dharma" archetype grid from the existing design. Each group links to
 * its tier page; on a tier page, that tier's group is highlighted.
 */
export function Archetypes({ active }: { active: TierSlug | null }) {
  return (
    <section id="archetypes" className="scroll-mt-32 bg-brand-deep py-20 text-white md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="lg:sticky lg:top-32 lg:self-start" data-reveal="left">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Wealth Dharma
          </p>
          <h2 className="mt-4 font-heading text-4xl leading-tight font-medium md:text-5xl">
            Which financial personality are you?
          </h2>
          <div className="mt-6 h-0.5 w-24 bg-gold" />
          <p className="mt-6 text-lg leading-relaxed text-heather">
            Take a 7-minute quiz and discover your financial archetype. This
            assessment covers 16 personalities to help you understand yourself
            and how your clients may decide, communicate and trust.
          </p>
          <a
            href={QUIZ_URL}
            className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-semibold text-brand transition duration-300 hover:-translate-y-0.5 hover:bg-lavender hover:shadow-lg hover:shadow-black/20"
          >
            Discover your financial personality
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <p className="mt-4 flex items-center gap-2 text-sm text-heather">
            <span className="text-heather" aria-hidden="true">✓</span>
            7 minutes · no sign-up required
          </p>
        </div>

        <div className="space-y-6 [&:has(.tier-row:hover)_.tier-row:not(:hover)]:opacity-50">
          {TIER_GROUPS.map((group, i) => (
            <TierRow key={group.slug} group={group} active={active} rowIndex={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TierRow({
  group,
  active,
  rowIndex,
}: {
  group: TierGroup;
  active: TierSlug | null;
  rowIndex: number;
}) {
  const isActive = active === group.slug;
  const dimmed = active !== null && !isActive;
  const style = CARD_STYLES[group.card];
  const cols =
    group.archetypes.length === 5
      ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
      : "grid-cols-2 sm:grid-cols-3";

  return (
    <div
      className={`tier-row rounded-2xl p-3 transition duration-300 ${
        isActive ? "bg-white/10 ring-2 ring-gold" : "hover:bg-white/5"
      } ${dimmed ? "opacity-55 hover:opacity-100" : ""}`}
    >
      <div className="mb-3 flex items-baseline justify-between gap-3 px-1">
        <p className="font-semibold">
          {group.plural}
          <span className="ml-2 text-sm font-normal text-heather">{group.tagline}</span>
        </p>
        {isActive ? (
          <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-ink">
            Your type
          </span>
        ) : (
          <a
            href={`/for/${group.slug}`}
            className="group/link shrink-0 text-sm text-heather underline-offset-2 hover:text-white hover:underline"
          >
            View page{" "}
            <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">→</span>
          </a>
        )}
      </div>
      <div className={`grid gap-3 ${cols}`}>
        {group.archetypes.map((a, i) => (
          // Wrapper handles the scroll reveal so it doesn't fight the tile's hover transition.
          <div key={a.name} data-reveal="scale" style={{ "--d": rowIndex * 2 + i } as CSSProperties}>
            <a
              href={`/for/${group.slug}`}
              className={`group relative flex h-full min-h-32 flex-col items-center justify-center gap-3 overflow-hidden rounded-xl px-3 py-5 text-center text-sm font-semibold transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 ${style}`}
            >
              {/* Shine sweep */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/20 transition-transform duration-700 ease-out group-hover:translate-x-[400%]"
              />
              <AnimalIcon name={a.icon} className="hover-wiggle h-11 w-16" />
              {a.name}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
