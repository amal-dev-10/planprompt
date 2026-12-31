"use client";

import { useEffect, useRef, useState } from "react";
import { MARKET_FALL_GRAPH } from "@/lib/tiers";

/**
 * A graph that plays in two stages while you scroll: the card stays pinned, the
 * lines run up to the market fall, then split, and each client's buy or sell is marked. The whole outcome is always shown
 * faintly, and written underneath, for anyone who doesn't scroll.
 *
 * Scrolling only picks the stage; all movement is CSS (.fall-* in globals.css).
 * The lines are SVG stretched to fit; all text is HTML, so it stays readable on phones.
 */

const { title, subtitle, points, fallLabel, marketLabel, market, phases, series } = MARKET_FALL_GRAPH;
const MARKET = "#257de0";
/** Rahul grey, Rohith black. */
const COLORS = ["#8b8a90", "#1c201f"];
const LAST = market.length - 1;
const FALL = phases[0].upTo;
const Y_MAX = 120;

const x = (i: number) => (i / LAST) * 100;
const y = (value: number) => 100 - (value / Y_MAX) * 100;

/** A smooth curve through the readings (Catmull-Rom as Béziers), never dipping below zero. */
function curve(values: readonly number[], shift: (i: number) => number = () => 0) {
  const pts = values.map((v, i) => [x(i), y(v) + shift(i)]);
  const low = (n: number) => Math.min(n, 100);
  return pts.slice(1).reduce((d, p2, i) => {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p3 = pts[i + 2] ?? p2;
    const c1 = `${p1[0] + (p2[0] - p0[0]) / 6},${low(p1[1] + (p2[1] - p0[1]) / 6)}`;
    const c2 = `${p2[0] - (p3[0] - p1[0]) / 6},${low(p2[1] - (p3[1] - p1[1]) / 6)}`;
    return `${d} C${c1} ${c2} ${p2[0]},${p2[1]}`;
  }, `M${pts[0][0]},${pts[0][1]}`);
}

const marketCurve = curve(market);
/** While the two hold the same, the lines run side by side so both can be seen. */
const lines = series.map((s, c) => curve(s.values, (i) => (i <= FALL ? (c ? 0.8 : -0.8) : 0)));

/** Where each bubble sits on wide screens, and the leader from it to its data point. */
const BUBBLES = [
  { box: "lg:left-[76%] lg:right-0 lg:top-[55%]", from: [76, 61] },
  { box: "lg:right-[34%] lg:top-[69%] lg:w-60", from: [66, y(series[1].values[series[1].act.at])] },
];

/** The stage the scroll position is in; -1 until the graph is reached. */
function useScrollPhase() {
  const steps = useRef<HTMLDivElement>(null);
  // Without scripts, the finished graph shows.
  const [phase, setPhase] = useState<number>(phases.length - 1);

  useEffect(() => {
    const bands = Array.from(steps.current?.children ?? []);
    // Read on every scroll, not by observer, so a fast flick can't skip a stage.
    const read = () => {
      const middle = window.innerHeight / 2;
      setPhase(bands.filter((b) => b.getBoundingClientRect().top <= middle + 1).length - 1);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return [steps, phase] as const;
}

function Bubble({ client, on, className = "" }: { client: number; on: boolean; className?: string }) {
  const s = series[client];
  return (
    <div
      data-on={on}
      className={`fall-pop rounded-xl border-2 bg-white px-3 py-2 text-xs leading-snug text-ink shadow-md sm:text-sm ${className}`}
      style={{ borderColor: COLORS[client] }}
    >
      <p className="font-semibold">{s.name}</p>
      <p>{s.says}</p>
    </div>
  );
}

export function MarketFallGraph() {
  const [steps, phase] = useScrollPhase();
  const upTo = phase < 0 ? 0 : phases[phase].upTo;

  return (
    <div className="fall-track">
      <div ref={steps} aria-hidden="true" className="fall-steps">
        {phases.map((p) => (
          <div key={p.label} className="fall-step" />
        ))}
      </div>

      <figure className="fall-card flex flex-col rounded-2xl bg-white px-4 py-3 shadow-xl shadow-(--tier-accent)/10 ring-1 ring-line sm:p-6 lg:px-8">
        <figcaption className="text-center">
          <h3 className="font-heading text-lg leading-tight font-medium text-ink sm:text-2xl">{title}</h3>
          <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">{subtitle}</p>
        </figcaption>

        <div className="relative mt-4 mr-2 ml-9 flex min-h-0 flex-1 flex-col lg:mr-3">
          <div className="relative min-h-0 flex-1">
            {[0, 20, 40, 60, 80, 100].map((v) => (
              <div key={v} aria-hidden="true" className="absolute inset-x-0 h-px bg-line" style={{ top: `${y(v)}%` }}>
                <span className="absolute right-full mr-2 -translate-y-1/2 text-xs text-ink-muted tabular-nums">{v}%</span>
              </div>
            ))}
            <div aria-hidden="true" className="absolute inset-y-0 border-l border-dashed border-ink-muted/60" style={{ left: `${x(FALL)}%` }} />
            <p className="absolute top-0 -translate-x-1/2 rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white sm:text-xs" style={{ left: `${x(FALL)}%` }}>
              {fallLabel}
            </p>

            {/* The outcome, faint, then the same lines drawn in as you scroll. */}
            {[false, true].map((drawn) => (
              <svg
                key={String(drawn)}
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className={`absolute inset-0 size-full ${drawn ? "fall-line" : "opacity-20"}`}
                style={drawn ? ({ "--to": `${x(upTo)}%` } as React.CSSProperties) : undefined}
              >
                <path d={`${marketCurve} L100,100 L0,100 Z`} fill={MARKET} fillOpacity="0.1" />
                <path d={marketCurve} fill="none" stroke={MARKET} strokeWidth="2" strokeDasharray="6 4" vectorEffect="non-scaling-stroke" />
                {series.map((s, c) => (
                  <path
                    key={s.name}
                    d={lines[c]}
                    fill="none"
                    stroke={COLORS[c]}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>
            ))}

            <p className="absolute -translate-x-1/2 -translate-y-full pb-1.5 text-xs font-semibold whitespace-nowrap" style={{ left: `${x(3)}%`, top: `${y(market[3])}%`, color: MARKET }}>
              {marketLabel}
            </p>

            {/* Leaders from each bubble to its data point (wide screens). */}
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" data-on={phase >= 1} className="fall-pop absolute inset-0 hidden size-full lg:block">
              {series.map((s, c) => (
                <line
                  key={s.name}
                  x1={BUBBLES[c].from[0]}
                  y1={BUBBLES[c].from[1]}
                  x2={x(s.act.at)}
                  y2={y(s.values[s.act.at])}
                  stroke={COLORS[c]}
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            {/* The data point where each one acts. */}
            {series.map((s, c) => (
              <div key={s.name} className="absolute" style={{ left: `${x(s.act.at)}%`, top: `${y(s.values[s.act.at])}%` }}>
                <div data-on={phase >= 1} className="fall-pop">
                  <span aria-hidden="true" className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white" style={{ borderColor: COLORS[c] }} />
                  <span className={`absolute text-xs font-semibold whitespace-nowrap text-ink ${c ? "bottom-2 left-2" : "top-2 left-1 lg:top-auto lg:right-2 lg:bottom-2 lg:left-auto"}`}>{s.act.label}</span>
                </div>
              </div>
            ))}

            {series.map((s, c) => (
              <p key={s.name} className={`absolute -translate-y-full pb-1 text-xs font-semibold text-ink tabular-nums ${c ? "right-[18%] lg:right-0" : "right-0"}`} style={{ top: `${y(s.values[LAST])}%` }}>
                {s.name} {s.values[LAST]}%
              </p>
            ))}

            {/* One bubble each, on the graph from lg. */}
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              {series.map((s, c) => (
                <Bubble key={s.name} client={c} on={phase >= 1} className={`absolute ${BUBBLES[c].box}`} />
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="relative mt-2 h-4 shrink-0 text-[11px] text-ink-muted sm:text-xs">
            {points.map((p, i) => (
              <span
                key={p}
                className={`absolute whitespace-nowrap ${i === 2 ? "-translate-x-full" : i === 0 ? "" : "-translate-x-1/2"}`}
                style={{ left: `${i * 50}%` }}
              >
                {p}
              </span>
            ))}
          </div>

          {/* On small screens the bubbles sit under the graph. */}
          <div className="mt-2 -ml-9 grid shrink-0 grid-cols-2 gap-2 lg:hidden">
            {series.map((s, c) => (
              <Bubble key={s.name} client={c} on={phase >= 1} />
            ))}
          </div>
        </div>

        <ul className="mt-3 flex shrink-0 flex-wrap justify-center gap-x-5 gap-y-1 border-t border-line pt-2 text-xs text-ink sm:text-sm">
          {series.map((s, c) => (
            <li key={s.name} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="h-1 w-6 rounded-full" style={{ background: COLORS[c] }} />
              {s.name}
            </li>
          ))}
          <li className="flex items-center gap-1.5">
            <span aria-hidden="true" className="w-6 border-t-2 border-dashed" style={{ borderColor: MARKET }} />
            {marketLabel}
          </li>
          <li className="text-ink-muted">Illustrative numbers.</li>
        </ul>
      </figure>
    </div>
  );
}
