import { SAME_SCORE_DEMO } from "@/lib/tiers";

/**
 * "Same score, different people": two clients with one risk score, side by side,
 * with everything the score leaves out and the advice each needs. A still picture;
 * MarketFallGraph below it plays the story as you scroll.
 */

/** Ring segments, one per trait. Colours are the same for both clients. */
const SEGMENTS = [
  { name: "Values", color: "#947231" },
  { name: "Priorities", color: "#7b3fa0" },
  { name: "Decision style", color: "#4a1a6b" },
  { name: "Under pressure", color: "#b07fd8" },
];

export function SameScoreDemo() {
  const { score, clients } = SAME_SCORE_DEMO;
  return (
    <div>
      <p className="text-center font-heading text-xl font-medium text-ink sm:text-2xl">
        Same score. Completely different advice.
      </p>

      <div className="mt-6 grid grid-cols-2 items-start gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6">
        {clients.map((c, ci) => (
          <ClientCard key={c.name} client={c} score={score} order={ci === 0 ? "lg:order-1" : "lg:order-3"} />
        ))}

        <div className="order-first col-span-2 flex items-center justify-center lg:order-2 lg:col-span-1 lg:flex-col" aria-hidden="true">
          <span className="flex size-11 items-center justify-center rounded-full bg-(--tier-accent) font-heading text-2xl font-semibold text-white shadow-lg shadow-(--tier-accent)/30 sm:size-14 sm:text-3xl">
            ≠
          </span>
          <p className="ml-3 text-xs font-semibold tracking-wider text-ink-muted uppercase lg:mt-3 lg:ml-0 lg:w-20 lg:text-center">
            Different people
          </p>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-ink-muted">Illustrative clients. Not real people.</p>
    </div>
  );
}

type Client = (typeof SAME_SCORE_DEMO)["clients"][number];

function ClientCard({ client: c, score, order }: { client: Client; score: number; order: string }) {
  return (
    <article className={`rounded-2xl border border-(--tier-accent)/25 bg-white p-3 shadow-xl shadow-(--tier-accent)/10 sm:p-6 ${order}`}>
      <div className="flex flex-col items-start gap-1 sm:flex-row sm:justify-between sm:gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink sm:text-lg">{c.name}</h3>
          <p className="text-xs text-ink-muted sm:text-sm">Age {c.age}</p>
        </div>
        <span className="rounded-full bg-(--tier-tint) px-2 py-0.5 text-[10px] leading-tight font-semibold text-(--tier-accent-ink) sm:px-3 sm:py-1 sm:text-xs">
          {c.archetype}
        </span>
      </div>

      <div className="mt-3 grid items-center gap-3 sm:mt-4 sm:gap-5 lg:grid-cols-[148px_1fr]">
        <ScoreRing score={score} />

        <dl className="space-y-1 sm:space-y-2">
          {c.traits.map((t, i) => {
            const seg = SEGMENTS[i];
            const isReaction = i === SEGMENTS.length - 1;
            return (
              <div key={t.label} className="px-1.5 py-1.5 sm:px-3 sm:py-2">
                <dt className="flex items-center gap-1.5 text-[11px] font-medium text-ink-muted sm:gap-2 sm:text-xs">
                  <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: seg.color }} />
                  {seg.name}
                  {t.label !== seg.name && <span className="hidden text-ink-muted/70 sm:inline">· {t.label}</span>}
                </dt>
                <dd className="mt-0.5 flex items-start gap-1.5 pl-3.5 text-[13px] leading-snug font-medium text-ink sm:items-center sm:pl-4 sm:text-[15px]">
                  {isReaction && (
                    <span
                      aria-hidden="true"
                      className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full text-xs text-white ${
                        c.reaction === "up" ? "bg-brand" : "bg-gold-deep"
                      }`}
                    >
                      {c.reaction === "up" ? "↗" : "↘"}
                    </span>
                  )}
                  {t.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>

      <p className="mt-3 rounded-xl bg-brand-deep px-3 py-2.5 text-xs leading-snug font-medium text-white sm:mt-4 sm:px-4 sm:py-3 sm:text-sm">
        <span className="text-gold">Advice: </span>
        {c.advice}
      </p>
    </article>
  );
}

/** The score in the middle, surrounded by the four things it leaves out. */
function ScoreRing({ score }: { score: number }) {
  const r = 62;
  const circumference = 2 * Math.PI * r;
  const arc = circumference / SEGMENTS.length - 6;

  return (
    <div className="relative mx-auto size-[104px] sm:size-[148px]">
      <svg viewBox="0 0 148 148" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="74" cy="74" r={r} fill="none" stroke="var(--line)" strokeWidth="10" />
        {SEGMENTS.map((seg, i) => (
          <circle
            key={seg.name}
            cx="74"
            cy="74"
            r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${arc} ${circumference}`}
            transform={`rotate(${(360 / SEGMENTS.length) * i + 3} 74 74)`}
          />
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading text-2xl leading-none font-medium text-ink sm:text-3xl">{score}</span>
        <span className="mt-0.5 text-[10px] font-medium text-ink-muted sm:mt-1 sm:text-[11px]">risk score</span>
        <span className="mt-0.5 text-[8px] font-semibold tracking-wider text-(--tier-accent-ink) uppercase sm:text-[10px]">
          + the person
        </span>
      </div>
    </div>
  );
}
