import type { PageContent, TierSlug } from "@/lib/tiers";
import { AdventurerMatch } from "./showcases/AdventurerMatch";
import { AnalystCharts } from "./showcases/AnalystCharts";
import { CollaboratorStory } from "./showcases/CollaboratorStory";
import { PlannerProcess } from "./showcases/PlannerProcess";

const SHOWCASES: Record<TierSlug, () => React.ReactNode> = {
  analysts: AnalystCharts,
  planners: PlannerProcess,
  adventurers: AdventurerMatch,
  collaborators: CollaboratorStory,
};

/**
 * The tier's own way of seeing the product: charts for Analysts, a process
 * for Planners, an idea sorter for Adventurers, a conversation for Collaborators.
 */
export function Showcase({ content }: { content: PageContent }) {
  if (!content.slug || !content.showcase) return null;
  const Body = SHOWCASES[content.slug];
  const { eyebrow, heading, intro } = content.showcase;
  // Analysts follow a light-grey hero, so their showcase sits on white; the rest on soft grey.
  const bg = content.slug === "analysts" ? "bg-white" : "bg-paper-soft";
  return (
    <section id="showcase" className={`scroll-mt-32 py-20 md:py-28 ${bg}`}>
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">{eyebrow}</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-ink md:text-[42px]">{heading}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">{intro}</p>
        </div>
        <div className="mt-12" data-reveal style={{ "--d": 2 } as React.CSSProperties}>
          <Body />
        </div>
      </div>
    </section>
  );
}
