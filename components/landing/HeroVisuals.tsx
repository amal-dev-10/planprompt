import type { CSSProperties } from "react";
import { ANALYST_HERO, CHART, COLLAB_ALIGNMENT, PLANNER_FILE, PLANNER_STEPS } from "@/lib/showcase";
import type { PageContent } from "@/lib/tiers";
import { CountUp } from "./motion";

/*
 * Tier-specific cards shown beside the hero copy. Each speaks the visitor's
 * language: numbers for Analysts, a checklist for Planners, a signal for
 * Adventurers and people for Collaborators. All data is illustrative.
 */

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-6 text-ink shadow-2xl shadow-black/15 md:p-7">
      {children}
    </div>
  );
}

function CardHeader({ kicker, title, badge }: { kicker: string; title: string; badge: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{kicker}</p>
        <p className="mt-1 text-lg font-semibold">{title}</p>
      </div>
      <span className="shrink-0 rounded-full bg-(--tier-tint) px-3 py-1 text-xs font-semibold text-(--tier-accent-ink)">
        {badge}
      </span>
    </div>
  );
}

/** Analysts: four dimension scores as a bar chart, plus stated vs behavioural. */
export function DataCard() {
  const d = ANALYST_HERO;
  const gap = d.behavioural - d.stated;
  return (
    <Card>
      <CardHeader kicker="Profile scores" title={d.client} badge={d.archetype} />
      <ul className="mt-6 space-y-3.5" aria-label="Dimension scores out of 100">
        {d.scores.map((s, i) => (
          <li key={s.dimension}>
            <div className="flex justify-between text-sm">
              <span>{s.dimension}</span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-3 flex-1">
                <div
                  className="grow-x h-full rounded-r-[4px]"
                  style={{ width: `${s.value}%`, background: CHART.behavioural, animationDelay: `${700 + i * 120}ms` }}
                />
              </div>
              <span className="w-7 text-right text-sm font-semibold tabular-nums">{s.value}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid grid-cols-3 divide-x divide-line rounded-xl bg-paper-soft text-center ring-1 ring-line">
        <div className="p-3">
          <p className="text-xs text-ink-muted">Stated risk</p>
          <p className="text-xl font-semibold">{d.stated}</p>
        </div>
        <div className="p-3">
          <p className="text-xs text-ink-muted">Behavioural</p>
          <p className="text-xl font-semibold">
            <CountUp value={d.behavioural} />
          </p>
        </div>
        <div className="p-3">
          <p className="text-xs text-ink-muted">Gap</p>
          <p className="text-xl font-semibold">{gap > 0 ? `+${gap}` : `−${Math.abs(gap)}`}</p>
        </div>
      </div>
    </Card>
  );
}

/** Planners: the client's file as a checklist that's mostly done. */
export function FileCard() {
  const doneCount = 3;
  return (
    <Card>
      <CardHeader kicker="Client file" title={PLANNER_FILE.client} badge={PLANNER_FILE.archetype} />
      <dl className="mt-5 space-y-2 border-y border-dashed border-line py-4 text-sm">
        {PLANNER_FILE.fields.map((f) => (
          <div key={f.label} className="flex justify-between gap-3">
            <dt className="text-ink-muted">{f.label}</dt>
            <dd className="text-right font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-4 space-y-2.5">
        {PLANNER_STEPS.map((s, i) => {
          const ok = i < doneCount;
          return (
            <li key={s.record} className="enter flex items-center gap-3 text-sm" style={step(5 + i)}>
              <span
                aria-hidden="true"
                className={`flex size-5 items-center justify-center rounded border text-[11px] font-bold ${
                  ok ? "border-(--tier-accent) bg-(--tier-accent) text-white" : "border-line text-transparent"
                }`}
              >
                ✓
              </span>
              <span className={ok ? "" : "text-ink-muted"}>
                {s.record}
                <span className="sr-only">{ok ? " (done)" : " (to do)"}</span>
              </span>
              <span className="ml-auto text-xs text-ink-muted">{s.when}</span>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-soft ring-1 ring-line">
          <div
            className="grow-x h-full rounded-full bg-(--tier-accent) [animation-delay:900ms]"
            style={{ width: `${(doneCount / PLANNER_STEPS.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-ink-muted">
          {doneCount} of {PLANNER_STEPS.length}
        </span>
      </div>
    </Card>
  );
}

/** Adventurers: one big number and what the client is ready for. */
export function SignalCard({ content }: { content: PageContent }) {
  const c = content.sampleClient;
  const ready = ["Growth ideas", "International equity", "New themes"];
  return (
    <Card>
      <CardHeader kicker="Client signal" title={c.name} badge={c.archetype} />
      <div className="mt-6 flex items-end gap-4">
        <p className="text-7xl leading-none font-semibold tracking-tight text-(--tier-accent-ink)">
          <CountUp value={c.risk} />
        </p>
        <div className="pb-1">
          <p className="text-sm font-semibold">{c.riskLabel} risk tolerance</p>
          <p className="text-sm text-ink-muted">out of 100</p>
        </div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-soft ring-1 ring-line">
        <div className="grow-x h-full rounded-full bg-(--tier-accent) [animation-delay:600ms]" style={{ width: `${c.risk}%` }} />
      </div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink-muted">Ready for</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {ready.map((r, i) => (
          <li
            key={r}
            className="enter flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1.5 text-sm font-medium text-brand-deep"
            style={step(6 + i)}
          >
            <span aria-hidden="true">✓</span>
            {r}
          </li>
        ))}
      </ul>
      <div className="enter mt-5 rounded-xl bg-(--tier-tint) p-4" style={step(9)}>
        <p className="text-xs font-semibold uppercase tracking-wider text-(--tier-accent-ink)">How to pitch it</p>
        <p className="mt-1 text-sm leading-relaxed">{c.adviserNote}</p>
      </div>
    </Card>
  );
}

/** Collaborators: two people and the goals they share. */
export function FamilyCard({ content }: { content: PageContent }) {
  const c = content.sampleClient;
  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className="flex -space-x-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-[#f4ecdc] text-lg font-semibold ring-4 ring-white">M</span>
          <span className="flex size-12 items-center justify-center rounded-full bg-[#dfd3e6] text-lg font-semibold ring-4 ring-white">A</span>
        </div>
        <div>
          <p className="text-lg font-semibold">{c.name}</p>
          <p className="text-sm text-(--tier-accent-ink)">{c.archetype}</p>
        </div>
      </div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink-muted">Goals they share</p>
      <ul className="mt-2 space-y-2">
        {COLLAB_ALIGNMENT.shared.map((g, i) => (
          <li
            key={g}
            className="enter flex items-center gap-3 rounded-xl bg-paper-soft px-3 py-2.5 text-sm font-medium ring-1 ring-line"
            style={step(5 + i)}
          >
            <span aria-hidden="true" className="text-base">♥</span>
            {g}
            <span className="ml-auto flex -space-x-1.5" aria-label="Both partners">
              <span className="size-4 rounded-full bg-[#f4ecdc] ring-2 ring-white" />
              <span className="size-4 rounded-full bg-[#dfd3e6] ring-2 ring-white" />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex justify-between gap-3 border-t border-line pt-4 text-sm">
        <span className="text-ink-muted">How they decide</span>
        <span className="font-medium">{c.decisionStyle}</span>
      </div>
      <div className="enter mt-4 rounded-xl bg-(--tier-tint) p-4" style={step(9)}>
        <p className="text-xs font-semibold uppercase tracking-wider text-(--tier-accent-ink)">Financial professional note</p>
        <p className="mt-1 text-sm leading-relaxed">{c.adviserNote}</p>
      </div>
    </Card>
  );
}
