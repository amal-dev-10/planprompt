"use client";

import { useState } from "react";
import { MARKET_FALL_GRAPH, SAME_SCORE_DEMO } from "@/lib/tiers";

/**
 * The same story as SameScoreDemo, as a graph: two clients with one score hold the
 * same amount in shares until the market falls, then go opposite ways.
 *
 * The lines are SVG stretched to fit; all text is HTML, so it stays readable on phones.
 */

const { title, subtitle, months, series } = MARKET_FALL_GRAPH;
/** Same as each client's arrow in the demo: plum for buying, gold for selling. */
const COLORS = ["#7b3fa0", "#a0761e"];
const LAST = months.length - 1;
const FALL = months.indexOf(0);

const x = (i: number) => (i / LAST) * 100;
const y = (value: number) => 100 - value;
const line = (values: readonly number[], from: number, to: number) =>
  values
    .slice(from, to + 1)
    .map((v, i) => `${x(from + i)},${y(v)}`)
    .join(" ");

function monthName(m: number) {
  if (m === 0) return "Market falls 20%";
  const n = Math.abs(m);
  return `${n} month${n === 1 ? "" : "s"} ${m < 0 ? "before" : "after"}`;
}

function Dot({ i, value, color }: { i: number; value: number; color: string }) {
  return (
    <span
      className="absolute size-2.5 -translate-1/2 rounded-full ring-2 ring-white"
      style={{ left: `${x(i)}%`, top: `${y(value)}%`, background: color }}
    />
  );
}

export function MarketFallGraph() {
  const [active, setActive] = useState<number | null>(null);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - box.left) / box.width) * LAST);
    setActive(Math.min(LAST, Math.max(0, i)));
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    setActive((i) => Math.min(LAST, Math.max(0, (i ?? FALL) + (e.key === "ArrowRight" ? 1 : -1))));
  }

  return (
    <figure className="rounded-2xl bg-white p-5 shadow-xl shadow-(--tier-accent)/10 ring-1 ring-line sm:p-8">
      <figcaption>
        <h3 className="font-heading text-2xl leading-tight font-medium text-ink">{title}</h3>
        <p className="mt-1.5 text-sm text-ink-muted">{subtitle}</p>
      </figcaption>

      <div className="mt-12 mr-1.5 ml-10 sm:mr-36">
        <div
          role="group"
          tabIndex={0}
          aria-label={`Line graph. Both clients score ${SAME_SCORE_DEMO.score} and hold ${series[0].values[0]}% in shares before the market falls 20%. Six months later ${series[0].name} holds ${series[0].values[LAST]}% and ${series[1].name} holds ${series[1].values[LAST]}%. Use the left and right arrow keys to read each month.`}
          onPointerMove={onPointerMove}
          onPointerDown={onPointerMove}
          onPointerLeave={() => setActive(null)}
          onFocus={() => setActive((i) => i ?? FALL)}
          onBlur={() => setActive(null)}
          onKeyDown={onKeyDown}
          className="relative h-64 touch-pan-y sm:h-80"
        >
          {[0, 25, 50, 75, 100].map((v) => (
            <div key={v} aria-hidden="true" className="absolute inset-x-0 h-px bg-line" style={{ top: `${y(v)}%` }}>
              <span className="absolute right-full mr-2 -translate-y-1/2 text-xs text-ink-muted tabular-nums">{v}%</span>
            </div>
          ))}

          {/* The market fall */}
          <div
            aria-hidden="true"
            className="absolute -top-3 bottom-0 border-l-[1.5px] border-dashed border-ink-muted"
            style={{ left: `${x(FALL)}%` }}
          >
            <span className="absolute bottom-full mb-1 -translate-x-1/2 text-xs font-semibold whitespace-nowrap text-ink">
              Market falls 20%
            </span>
          </div>

          <div aria-hidden="true" className="graph-lines absolute inset-0">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible">
              <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {series.map((s, i) => (
                  <polyline key={s.name} points={line(s.values, FALL, LAST)} stroke={COLORS[i]} vectorEffect="non-scaling-stroke" />
                ))}
                {/* One line while the two clients are the same */}
                <polyline points={line(series[0].values, 0, FALL)} stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
            <Dot i={FALL} value={series[0].values[FALL]} color="var(--ink)" />
            {series.map((s, i) => (
              <Dot key={s.name} i={LAST} value={s.values[LAST]} color={COLORS[i]} />
            ))}
          </div>

          <p
            aria-hidden="true"
            className="absolute bg-white text-xs leading-tight whitespace-nowrap text-ink-muted"
            style={{ bottom: `calc(${series[0].values[0]}% + 6px)` }}
          >
            <span className="block font-semibold text-ink">Same score: {SAME_SCORE_DEMO.score}</span>
            Same {series[0].values[0]}%<span className="hidden sm:inline"> in shares</span>
          </p>

          {series.map((s) => (
            <p
              key={s.name}
              aria-hidden="true"
              // Phones: above the line's end. Wider screens: beside it, kept above the month labels.
              className={`graph-end absolute right-0 bottom-(--end) mb-2 text-right text-xs leading-tight whitespace-nowrap text-ink-muted sm:right-auto sm:left-full sm:mb-0 sm:ml-3 sm:text-left sm:text-sm ${
                s.values[LAST] < 10 ? "sm:translate-y-[15%]" : "sm:translate-y-1/2"
              }`}
              style={{ "--end": `${s.values[LAST]}%` } as React.CSSProperties}
            >
              <span className="block font-semibold text-ink">
                {s.name} {s.values[LAST]}%
              </span>
              {s.action}
            </p>
          ))}

          {active !== null && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-px bg-ink/40"
                style={{ left: `${x(active)}%` }}
              />
              {series.map((s, i) => (
                <Dot key={s.name} i={active} value={s.values[active]} color={active <= FALL ? "var(--ink)" : COLORS[i]} />
              ))}
              <div
                role="status"
                className="pointer-events-none absolute top-2 z-10 rounded-lg bg-ink px-3 py-2 text-xs whitespace-nowrap text-white shadow-lg"
                style={active > LAST / 2 ? { right: `calc(${100 - x(active)}% + 12px)` } : { left: `calc(${x(active)}% + 12px)` }}
              >
                <p className="text-white/75">{monthName(months[active])}</p>
                {series.map((s, i) => (
                  <p key={s.name} className="mt-1 flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-0.5 w-3 rounded-full"
                      style={{ background: active <= FALL ? "#ffffff" : ["#c79be6", "#dcae4f"][i] }}
                    />
                    <span className="font-semibold tabular-nums">{s.values[active]}%</span>
                    <span className="text-white/75">{s.name}</span>
                  </p>
                ))}
              </div>
            </>
          )}
        </div>

        <div aria-hidden="true" className="relative mt-2 h-5 text-xs text-ink-muted">
          {months.map((m, i) =>
            m % 3 === 0 ? (
              <span
                key={m}
                className={`absolute whitespace-nowrap ${i === LAST ? "-translate-x-full" : i === 0 ? "" : "-translate-x-1/2"}`}
                style={{ left: `${x(i)}%` }}
              >
                {m === 0 ? "Fall" : `${m < 0 ? "−" : "+"}${Math.abs(m)} mo`}
              </span>
            ) : null,
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-t border-line pt-4 text-xs text-ink-muted">
        <details>
          <summary className="cursor-pointer font-semibold text-(--tier-accent-ink)">See the numbers</summary>
          <table className="mt-3 text-left tabular-nums">
            <thead>
              <tr>
                <th className="py-1 pr-6 font-medium">Month</th>
                {series.map((s) => (
                  <th key={s.name} className="py-1 pr-6 font-medium">{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {months.map((m, i) => (
                <tr key={m} className="border-t border-line text-ink">
                  <td className="py-1 pr-6">{monthName(m)}</td>
                  {series.map((s) => (
                    <td key={s.name} className="py-1 pr-6">{s.values[i]}%</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
        <p>Illustrative numbers. Not real people or results.</p>
      </div>
    </figure>
  );
}
