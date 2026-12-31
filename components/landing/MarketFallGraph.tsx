"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MARKET_FALL_GRAPH, SAME_SCORE_DEMO } from "@/lib/tiers";

/**
 * The same story as SameScoreDemo, as a graph that plays while you scroll: the card
 * stays pinned, and each phase draws the next part of the lines and brings in the
 * tags that explain it. Hover, focus or tap a dot for the behaviour behind it.
 *
 * Scrolling only picks the phase; all movement is CSS (.fall-* in globals.css).
 * The lines are SVG stretched to fit; all text is HTML, so it stays readable on phones.
 */

const { title, subtitle, points, fall, market, phases, crash, series } = MARKET_FALL_GRAPH;
const { score, clients } = SAME_SCORE_DEMO;
/** Same as each client's arrow in the demo: plum for buying, gold for selling. */
const COLORS = ["#7b3fa0", "#a0761e"];
const TEXT = ["text-brand", "text-gold-ink"];
const TAG = ["border-brand/30 bg-lavender", "border-gold-deep/35 bg-gold-tint"];
const MARKET = "#257de0";
const LAST = points.length - 1;
const Y_MAX = 110;

const x = (i: number) => (i / LAST) * 100;
const y = (value: number) => 100 - (value / Y_MAX) * 100;
const line = (values: readonly number[], from: number, to: number) =>
  values
    .slice(from, to + 1)
    .map((v, i) => `${x(from + i)},${y(v)}`)
    .join(" ");

/** The dots: one shared at the fall, then one per client. */
const DOTS = [
  { i: fall as number, value: series[0].values[fall] as number, who: [0, 1] },
  ...[0, 1].flatMap((c) =>
    points.flatMap((_, i) => (i > fall ? [{ i, value: series[c].values[i] as number, who: [c] }] : [])),
  ),
];

/** The phase the scroll position is in; -1 until the graph is reached. */
function useScrollPhase() {
  const steps = useRef<HTMLDivElement>(null);
  // Without scripts, the finished graph shows.
  const [phase, setPhase] = useState(phases.length - 1);

  useEffect(() => {
    const bands = Array.from(steps.current?.children ?? []);
    // Fires whenever a band crosses the middle of the screen.
    const observer = new IntersectionObserver(
      () => {
        const middle = window.innerHeight / 2;
        setPhase(bands.filter((b) => b.getBoundingClientRect().top <= middle + 1).length - 1);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    bands.forEach((b) => observer.observe(b));
    return () => observer.disconnect();
  }, []);

  return [steps, phase] as const;
}

function Tag({
  on,
  order,
  className,
  children,
}: {
  on: boolean;
  order: number;
  className: string;
  children: ReactNode;
}) {
  return (
    <div
      data-on={on}
      style={{ "--i": order } as CSSProperties}
      className={`fall-pop rounded-lg border px-2.5 py-2 text-[11px] leading-snug text-ink-muted sm:text-xs ${className}`}
    >
      {children}
    </div>
  );
}

/** One value, one priority and one decision style: what the score leaves out. */
function Traits({ client }: { client: number }) {
  const [value, priority, style] = clients[client].traits;
  return (
    <dl className="space-y-0.5">
      {[
        ["Values", value.value],
        ["Priority", priority.value],
        ["Style", style.value],
      ].map(([label, text]) => (
        <div key={label}>
          <dt className="inline font-semibold text-ink">{label}: </dt>
          <dd className="inline">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The behaviour behind one dot. */
function DotDetail({ dot }: { dot: (typeof DOTS)[number] }) {
  // Upper dots open downwards and lower ones upwards, so the card stays over the graph.
  const vertical =
    dot.value > 50
      ? { top: `calc(${y(dot.value)}% + 16px)` }
      : { bottom: `calc(${100 - y(dot.value)}% + 16px)` };
  return (
    <div
      id="fall-dot-detail"
      role="tooltip"
      className="pointer-events-none absolute z-20 w-60 space-y-3 rounded-xl bg-white p-3.5 text-xs leading-snug text-ink-muted shadow-xl ring-1 ring-line"
      style={{ ...vertical, left: `clamp(0px, ${x(dot.i)}% - 7.5rem, 100% - 15rem)` }}
    >
      {dot.who.map((c) => (
        <div key={c}>
          <p className="flex justify-between gap-2 font-semibold text-ink">
            <span className={TEXT[c]}>{series[c].name}</span>
            <span className="tabular-nums">
              {points[dot.i]} · {dot.value}%
            </span>
          </p>
          <p className="mt-0.5 text-ink">{series[c].why[dot.i - fall]}</p>
          <p className={`mt-1.5 mb-0.5 font-semibold ${TEXT[c]}`}>{clients[c].archetype}</p>
          <Traits client={c} />
        </div>
      ))}
    </div>
  );
}

export function MarketFallGraph() {
  const [steps, phase] = useScrollPhase();
  const [active, setActive] = useState<{ dot: number; phase: number } | null>(null);
  const upTo = phase < 0 ? 0 : phases[phase].upTo;
  const to = { "--to": `${x(upTo)}%` } as CSSProperties;
  // Moving on to another phase closes an open dot, for good.
  if (active && active.phase !== phase) setActive(null);
  const open = active?.phase === phase ? DOTS[active.dot] : null;

  return (
    <div className="fall-track">
      <div ref={steps} aria-hidden="true" className="fall-steps">
        {phases.map((p) => (
          <div key={p.label} className="fall-step" />
        ))}
      </div>

      <figure
        onClick={() => setActive(null)}
        onKeyDown={(e) => e.key === "Escape" && setActive(null)}
        className="fall-card flex flex-col rounded-2xl bg-white px-4 py-3 shadow-xl shadow-(--tier-accent)/10 ring-1 ring-line sm:p-6 lg:px-8"
      >
        <figcaption className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1.5">
          <div>
            <h3 className="font-heading text-lg leading-tight font-medium text-ink sm:text-2xl">{title}</h3>
            <p className="mt-0.5 text-xs text-ink-muted sm:mt-1 sm:text-sm">{subtitle}</p>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
            {series.map((s, c) => (
              <li key={s.name} className="flex items-center gap-1.5">
                <span aria-hidden="true" className="h-0.5 w-4 rounded-full" style={{ background: COLORS[c] }} />
                {s.name}
              </li>
            ))}
            <li className="flex items-center gap-1.5">
              <span aria-hidden="true" className="w-4 border-t-2 border-dashed" style={{ borderColor: MARKET }} />
              Market (start = 100)
            </li>
          </ul>
        </figcaption>

        <ol className="mt-3 grid grid-cols-[1fr_1fr_0.8fr_1.2fr] gap-1.5 text-[11px] leading-tight sm:mt-4 sm:grid-cols-4 sm:text-xs">
          {phases.map((p, i) => (
            <li
              key={p.label}
              aria-current={i === phase ? "step" : undefined}
              className={`border-t-2 pt-1.5 transition-colors duration-300 ${
                i <= phase ? "border-(--tier-accent)" : "border-line"
              } ${i === phase ? "font-semibold text-ink" : "text-ink-muted"}`}
            >
              {p.label}
            </li>
          ))}
        </ol>

        <div className="relative mt-4 mr-2 ml-9 flex min-h-0 flex-1 flex-col lg:mr-3">
          <div className="relative min-h-0 flex-1">
            {[0, 20, 40, 60, 80, 100].map((v) => (
              <div key={v} aria-hidden="true" className="absolute inset-x-0 h-px bg-line" style={{ top: `${y(v)}%` }}>
                <span className="absolute right-full mr-2 -translate-y-1/2 text-xs text-ink-muted tabular-nums">
                  {v}%
                </span>
              </div>
            ))}

            {/* Market: context, so a shaded area under a dashed line */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="fall-line absolute inset-0 size-full"
              style={to}
            >
              <polygon points={`0,100 ${line(market, 0, LAST)} 100,100`} fill={MARKET} fillOpacity="0.1" />
              <polyline
                points={line(market, 0, LAST)}
                fill="none"
                stroke={MARKET}
                strokeWidth="1.5"
                strokeDasharray="6 4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="fall-line fall-line-late absolute inset-0 size-full"
              style={to}
            >
              <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {series.map((s, c) => (
                  <polyline
                    key={s.name}
                    points={line(s.values, fall, LAST)}
                    stroke={COLORS[c]}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                {/* One line while the two clients are the same */}
                <polyline points={line(series[0].values, 0, fall)} stroke="var(--ink)" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>

            <p
              data-on={phase >= 0}
              className="fall-pop absolute left-1.5 text-[11px] leading-tight text-ink-muted sm:text-xs"
              style={{ bottom: `calc(${100 - y(series[0].values[0])}% + 6px)` }}
            >
              <span className="block font-semibold text-ink">Same score: {score}</span>
              <span className="max-lg:[@media(max-height:44rem)]:hidden">Same {series[0].values[0]}% in shares</span>
            </p>

            {DOTS.map((d, n) => (
              <button
                key={n}
                type="button"
                disabled={d.i > upTo}
                data-on={d.i <= upTo}
                aria-label={`${d.who.map((c) => series[c].name).join(" and ")}, ${points[d.i]}: ${d.value}% in shares. Why?`}
                aria-describedby={open === d ? "fall-dot-detail" : undefined}
                onPointerEnter={() => setActive({ dot: n, phase })}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive({ dot: n, phase })}
                onBlur={() => setActive(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActive({ dot: n, phase });
                }}
                className="fall-pop group absolute z-10 -mt-4 -ml-4 flex size-8 cursor-pointer items-center justify-center rounded-full disabled:pointer-events-none"
                style={{ left: `${x(d.i)}%`, top: `${y(d.value)}%` }}
              >
                <span
                  className="size-3 rounded-full ring-2 ring-white transition-transform duration-200 group-hover:scale-125"
                  style={{ background: d.who.length > 1 ? "var(--ink)" : COLORS[d.who[0]] }}
                />
              </button>
            ))}

            {open && <DotDetail dot={open} />}
          </div>

          <div aria-hidden="true" className="relative mt-2 h-4 shrink-0 text-[11px] text-ink-muted sm:text-xs">
            {points.map((p, i) => (
              <span
                key={p}
                className={`absolute whitespace-nowrap ${i === LAST ? "-translate-x-full" : i === 0 ? "" : "-translate-x-1/2"}`}
                style={{ left: `${x(i)}%` }}
              >
                {p}
              </span>
            ))}
          </div>

          {/*
            Tags. Below lg they share one two-column space under the graph, a phase at a time.
            From lg they sit on the graph, in the gaps the lines leave (bottom-6 skips the axis labels).
          */}
          <div className="mt-2 -ml-9 grid shrink-0 grid-cols-2 gap-2 lg:pointer-events-none lg:absolute lg:inset-0 lg:bottom-6 lg:m-0 lg:block">
            <Tag
              on={phase >= 1}
              order={0}
              className={`col-start-1 col-end-3 row-start-1 self-start border-line bg-white lg:absolute lg:top-0 lg:left-[42%] ${phase > 1 ? "max-lg:invisible" : ""}`}
            >
              <p className="font-semibold text-ink">{crash.title}</p>
              <p>{crash.body}</p>
            </Tag>

            {series.map((s, c) => (
              <div
                key={s.name}
                className={`row-start-1 flex flex-col gap-1.5 lg:absolute lg:flex-row lg:items-start lg:gap-2 ${
                  c === 0
                    ? "col-start-1 lg:top-[48%] lg:right-0 lg:left-[64%]"
                    : "col-start-2 lg:bottom-3 lg:left-3 lg:w-[41%]"
                }`}
              >
                <Tag on={phase === 2} order={1 + c * 2} className={`lg:flex-1 ${TAG[c]}`}>
                  <p className={`font-semibold ${TEXT[c]}`}>{s.split.title}</p>
                  {/* Short screens need the room for the graph; the dots still say it. */}
                  <p className="[@media(max-height:44rem)]:hidden">{s.split.body}</p>
                  <p className={`mt-1 font-semibold ${TEXT[c]}`}>{clients[c].archetype}</p>
                </Tag>
                <Tag on={phase === 2} order={2 + c * 2} className={`lg:flex-1 ${TAG[c]}`}>
                  <Traits client={c} />
                </Tag>
              </div>
            ))}

            {series.map((s, c) => (
              <Tag
                key={s.name}
                on={phase === 3}
                order={c}
                className={`row-start-1 self-start lg:absolute lg:right-0 lg:w-56 ${TAG[c]} ${
                  c === 0 ? "col-start-1 lg:top-[42%]" : "col-start-2 lg:bottom-4"
                }`}
              >
                <p className={`font-semibold ${TEXT[c]}`}>{s.end.title}</p>
                <p>{s.end.body}</p>
                <p className="text-ink">{s.end.note}</p>
              </Tag>
            ))}
          </div>
        </div>

        <p className="mt-2 shrink-0 text-[11px] lg:mt-3 text-ink-muted sm:text-xs">
          Illustrative numbers. Not real people or returns.
          <span className="hidden sm:inline"> Both clients scored {score}/100 on risk.</span>
        </p>
      </figure>
    </div>
  );
}
