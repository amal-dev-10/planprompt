"use client";

import { useState } from "react";
import { DIMENSIONS, type DimensionVisual } from "@/lib/tiers";

/** Tabbed explorer for the four dimensions. Changes only when the visitor picks a tab. */
export function DimensionExplorer() {
  const [active, setActive] = useState(0);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (active + dir + DIMENSIONS.length) % DIMENSIONS.length;
    setActive(next);
    document.getElementById(`dim-tab-${next}`)?.focus();
  }

  const d = DIMENSIONS[active];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div role="tablist" aria-label="Dimensions" aria-orientation="vertical" className="space-y-3" onKeyDown={onKeyDown}>
        {DIMENSIONS.map((dim, i) => {
          const selected = i === active;
          return (
            <button
              key={dim.name}
              id={`dim-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="dim-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                selected
                  ? "border-(--tier-accent)/40 bg-white shadow-lg shadow-(--tier-accent)/10"
                  : "border-transparent bg-white/50 hover:bg-white hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full font-heading text-lg font-semibold transition-colors duration-300 ${
                    selected ? "bg-(--tier-accent) text-white" : "bg-(--tier-tint) text-(--tier-accent-ink)"
                  }`}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{dim.name}</h3>
                  <p
                    className={`leading-relaxed text-ink-muted transition-all duration-300 ${
                      selected ? "mt-1 max-h-32 opacity-100" : "max-h-0 opacity-0 lg:max-h-0"
                    }`}
                  >
                    {dim.body}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div
        id="dim-panel"
        role="tabpanel"
        aria-labelledby={`dim-tab-${active}`}
        className="relative overflow-hidden rounded-3xl bg-brand-deep p-7 text-white md:p-9"
      >
        {/* key forces a re-mount so the chart draws on every switch */}
        <div key={active} className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Sample question
          </p>
          <p className="mt-3 font-heading text-2xl leading-snug md:text-[28px]">
            {d.question}
          </p>
          <div className="mt-8 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-heather">
              What you see as the financial professional
            </p>
            <Visual visual={d.visual} />
            {d.visual.caption && <p className="mt-5 text-sm text-heather">{d.visual.caption}</p>}
          </div>
          <p className="mt-4 text-xs text-heather">Illustrative data.</p>
        </div>
      </div>
    </div>
  );
}

function Visual({ visual }: { visual: DimensionVisual }) {
  if (visual.kind === "bars") {
    return (
      <ul className="mt-4 space-y-4">
        {visual.bars.map((b, i) => (
          <li key={b.label}>
            <div className="flex justify-between text-sm">
              <span>{b.label}</span>
              <span className="tabular-nums text-heather">{b.value}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className={`grow-x h-full rounded-full ${b.muted ? "bg-white/35" : "bg-gold"}`}
                style={{ width: `${b.value}%`, animationDelay: `${i * 80}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
    );
  }
  if (visual.kind === "list") {
    return (
      <ul className="mt-4 space-y-3">
        {visual.items.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden="true" className="text-gold">✓</span>
            {item}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="mt-4 space-y-3">
      {visual.choices.map((c) => (
        <li key={c.options[0]} className="grid grid-cols-2 gap-2 text-sm">
          {c.options.map((option, i) => (
            <span
              key={option}
              className={`rounded-lg px-3 py-2 text-center ${i === c.picked ? "bg-white font-semibold text-brand-deep" : "text-heather ring-1 ring-white/20"}`}
            >
              {option}
              {i === c.picked && <span className="sr-only"> (this client)</span>}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}
