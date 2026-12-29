"use client";

import { useEffect, useRef, useState } from "react";
import { BOOK_BY_TIER, CHART, RISK_GAP_CLIENTS, riskGapStats } from "@/lib/showcase";

const TICKS = [0, 25, 50, 75, 100];

/** Becomes true once the element has scrolled into view (drives the chart entrance). */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

export function AnalystCharts() {
  const stats = riskGapStats();
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Average gap, stated vs behavioural" value={`${stats.avgAbsGap} pts`} note={`across ${stats.sample} sample clients`} />
        <StatTile label="Overstate their risk by 15+ points" value={`${stats.overstated} of ${stats.sample}`} note="would likely be over-allocated to equity" />
        <StatTile label="Sample client book" value={`${stats.bookSize} clients`} note="profiled across four professional-facing types" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <RiskGapChart />
        <BookChart />
      </div>
      <p className="text-center text-xs text-ink-muted">
        Illustrative data for demonstration. Not real clients or results.
      </p>
    </div>
  );
}

function StatTile({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-1 text-xs text-ink-muted">{note}</p>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  legend,
  table,
  children,
}: {
  title: string;
  subtitle: string;
  legend?: React.ReactNode;
  table: React.ReactNode;
  children: React.ReactNode;
}) {
  const [view, setView] = useState<"chart" | "table">("chart");
  return (
    <figure className="rounded-2xl bg-white p-5 ring-1 ring-line sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <figcaption className="font-semibold text-ink">{title}</figcaption>
          <p className="mt-0.5 text-sm text-ink-muted">{subtitle}</p>
        </div>
        <div className="flex rounded-lg bg-paper-soft p-0.5 text-xs font-semibold ring-1 ring-line" role="group" aria-label="View">
          {(["chart", "table"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`rounded-md px-2.5 py-1 capitalize transition ${
                view === v ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:text-ink"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      {legend && view === "chart" && <div className="mt-4">{legend}</div>}
      <div className="mt-4">{view === "chart" ? children : table}</div>
    </figure>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
      <span className="size-2.5 rounded-full" style={{ background: color }} aria-hidden="true" />
      {label}
    </span>
  );
}

function Tooltip({ children, left }: { children: React.ReactNode; left: string }) {
  return (
    <div
      role="tooltip"
      className="pointer-events-none absolute bottom-full z-20 mb-2 -translate-x-1/2 rounded-lg bg-ink px-3 py-2 text-xs whitespace-nowrap text-white shadow-lg"
      style={{ left }}
    >
      {children}
    </div>
  );
}

/** Dumbbell chart: stated vs behavioural risk per client. */
function RiskGapChart() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const biggest = RISK_GAP_CLIENTS.reduce(
    (best, c, i) => (Math.abs(c.behavioural - c.stated) > Math.abs(RISK_GAP_CLIENTS[best].behavioural - RISK_GAP_CLIENTS[best].stated) ? i : best),
    0,
  );

  const table = (
    <table className="w-full text-sm">
      <caption className="sr-only">Stated vs behavioural risk for eight sample clients</caption>
      <thead>
        <tr className="border-b border-line text-left text-xs text-ink-muted">
          <th className="py-2 font-medium">Client</th>
          <th className="py-2 text-right font-medium">Stated</th>
          <th className="py-2 text-right font-medium">Behavioural</th>
          <th className="py-2 text-right font-medium">Gap</th>
        </tr>
      </thead>
      <tbody className="tabular-nums">
        {RISK_GAP_CLIENTS.map((c) => (
          <tr key={c.client} className="border-b border-line last:border-0">
            <td className="py-2">
              {c.client} <span className="text-ink-muted">· {c.archetype}</span>
            </td>
            <td className="py-2 text-right">{c.stated}</td>
            <td className="py-2 text-right">{c.behavioural}</td>
            <td className="py-2 text-right">{signed(c.behavioural - c.stated)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <ChartCard
      title="Stated vs behavioural risk"
      subtitle="Risk score, 0–100, per sample client"
      legend={
        <div className="flex gap-4">
          <LegendDot color={CHART.stated} label="Stated (risk form)" />
          <LegendDot color={CHART.behavioural} label="Behavioural (PlanPrompt)" />
        </div>
      }
      table={table}
    >
      <div ref={ref}>
        <ul className="space-y-1">
          {RISK_GAP_CLIENTS.map((c, i) => {
            const lo = Math.min(c.stated, c.behavioural);
            const hi = Math.max(c.stated, c.behavioural);
            // Before the chart is in view, the behavioural dot sits on the stated one and then slides out.
            const beh = inView ? c.behavioural : c.stated;
            const isActive = active === i;
            return (
              <li
                key={c.client}
                tabIndex={0}
                aria-label={`${c.client}, ${c.archetype}: stated ${c.stated}, behavioural ${c.behavioural}, gap ${signed(c.behavioural - c.stated)}`}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={`grid grid-cols-[5.5rem_1fr] items-center gap-3 rounded-lg px-1 outline-none transition-colors sm:grid-cols-[9.5rem_1fr] ${
                  isActive ? "bg-paper-soft" : ""
                } focus-visible:ring-2 focus-visible:ring-brand`}
              >
                <div className="min-w-0 py-1.5">
                  <p className="text-sm font-medium text-ink">{c.client}</p>
                  <p className="truncate text-xs text-ink-muted">{c.archetype}</p>
                </div>
                <div className="relative h-9">
                  {TICKS.map((t) => (
                    <span key={t} aria-hidden="true" className="absolute inset-y-0 w-px" style={{ left: `${t}%`, background: CHART.grid }} />
                  ))}
                  {/* Connector */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 h-0.5 -translate-y-1/2 transition-all duration-1000 ease-[cubic-bezier(.2,.8,.2,1)]"
                    style={{
                      left: `${inView ? lo : c.stated}%`,
                      width: `${inView ? hi - lo : 0}%`,
                      background: CHART.axis,
                      transitionDelay: `${i * 70}ms`,
                    }}
                  />
                  <Dot left={c.stated} color={CHART.stated} />
                  <Dot left={beh} color={CHART.behavioural} delay={i * 70} />
                  {/* One selective direct label: the biggest gap */}
                  {i === biggest && inView && (
                    <span
                      className="enter absolute top-1/2 ml-3 -translate-y-1/2 text-xs font-semibold text-ink-muted"
                      style={{ left: `${hi}%`, "--i": 8 } as React.CSSProperties}
                    >
                      {signed(c.behavioural - c.stated)}
                    </span>
                  )}
                  {isActive && (
                    <Tooltip left={`${(lo + hi) / 2}%`}>
                      <p className="mb-1 text-[11px] text-white/70">
                        {c.client} · {c.archetype}
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="h-0.5 w-3" style={{ background: CHART.stated }} />
                        <strong className="tabular-nums">{c.stated}</strong>
                        <span className="text-white/70">stated</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="h-0.5 w-3" style={{ background: CHART.behavioural }} />
                        <strong className="tabular-nums">{c.behavioural}</strong>
                        <span className="text-white/70">behavioural</span>
                      </p>
                    </Tooltip>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
        {/* x-axis */}
        <div className="mt-1 grid grid-cols-[5.5rem_1fr] gap-3 px-1 sm:grid-cols-[9.5rem_1fr]" aria-hidden="true">
          <span />
          <div className="relative h-5 border-t" style={{ borderColor: CHART.axis }}>
            {TICKS.map((t) => (
              <span key={t} className="absolute top-1 -translate-x-1/2 text-[11px] tabular-nums text-ink-muted" style={{ left: `${t}%` }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ChartCard>
  );
}

function Dot({ left, color, delay = 0 }: { left: number; color: string; delay?: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white transition-[left] duration-1000 ease-[cubic-bezier(.2,.8,.2,1)]"
      style={{ left: `${left}%`, background: color, transitionDelay: `${delay}ms` }}
    />
  );
}

/** Ranked horizontal bars: sample book by adviser-facing type (one series, one colour). */
function BookChart() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const max = 50;

  const table = (
    <table className="w-full text-sm">
      <caption className="sr-only">Sample client book by type</caption>
      <thead>
        <tr className="border-b border-line text-left text-xs text-ink-muted">
          <th className="py-2 font-medium">Type</th>
          <th className="py-2 text-right font-medium">Clients</th>
        </tr>
      </thead>
      <tbody className="tabular-nums">
        {BOOK_BY_TIER.map((t) => (
          <tr key={t.tier} className="border-b border-line last:border-0">
            <td className="py-2">{t.tier}</td>
            <td className="py-2 text-right">{t.clients}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <ChartCard title="Sample book by client type" subtitle="Number of clients, sample of 120" table={table}>
      <div ref={ref}>
        <ul className="space-y-3">
          {BOOK_BY_TIER.map((t, i) => (
            <li
              key={t.tier}
              tabIndex={0}
              aria-label={`${t.tier}: ${t.clients} clients`}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="rounded-lg px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <p className="text-sm text-ink">{t.tier}</p>
              <div className="relative mt-1.5 flex h-6 items-center">
                <span
                  aria-hidden="true"
                  className="h-6 rounded-r-[4px] transition-[width,filter] duration-1000 ease-[cubic-bezier(.2,.8,.2,1)]"
                  style={{
                    width: inView ? `${(t.clients / max) * 85}%` : "0%",
                    background: CHART.behavioural,
                    transitionDelay: `${i * 90}ms`,
                    filter: active === i ? "brightness(1.15)" : undefined,
                  }}
                />
                <span
                  className="ml-2 text-sm font-semibold tabular-nums text-ink transition-opacity duration-500"
                  style={{ opacity: inView ? 1 : 0, transitionDelay: `${400 + i * 90}ms` }}
                >
                  {t.clients}
                </span>
                {active === i && (
                  <Tooltip left={`${(t.clients / max) * 42}%`}>
                    <strong className="tabular-nums">{t.clients} clients</strong>{" "}
                    <span className="text-white/70">· {Math.round((t.clients / 120) * 100)}% of book</span>
                  </Tooltip>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="mt-2 border-t" style={{ borderColor: CHART.axis }} />
      </div>
    </ChartCard>
  );
}

function signed(n: number) {
  return n > 0 ? `+${n}` : `${n}`.replace("-", "−");
}
