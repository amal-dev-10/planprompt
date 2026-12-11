"use client";

import { useEffect, useRef, useState } from "react";
import { DIMENSIONS, type DimensionVisual } from "@/lib/tiers";
import { usePrefersReducedMotion } from "./motion";

const AUTOPLAY_MS = 6000;

/**
 * Tabbed explorer for the four dimensions. Plays through the tabs on its own
 * while it's on screen, until the visitor hovers or picks one.
 */
export function DimensionExplorer() {
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = autoplay && !paused && onScreen && !reduced;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % DIMENSIONS.length), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [running, active]);

  function select(i: number) {
    setActive(i);
    setAutoplay(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = (active + dir + DIMENSIONS.length) % DIMENSIONS.length;
    select(next);
    document.getElementById(`dim-tab-${next}`)?.focus();
  }

  const d = DIMENSIONS[active];

  return (
    <div
      ref={ref}
      className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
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
              onClick={() => select(i)}
              className={`group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                selected
                  ? "border-(--tier-accent)/40 bg-white shadow-lg shadow-(--tier-accent)/10"
                  : "border-transparent bg-white/50 hover:bg-white hover:shadow-sm"
              }`}
            >
              <div className="flex items-start gap-4">
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold transition-colors duration-300 ${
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
              {/* Autoplay progress */}
              {selected && running && (
                <span
                  key={active}
                  aria-hidden="true"
                  className="grow-x absolute inset-x-0 bottom-0 h-0.5 bg-(--tier-accent)"
                  style={{ animationDuration: `${AUTOPLAY_MS}ms`, animationTimingFunction: "linear" }}
                />
              )}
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
        <div
          aria-hidden="true"
          className="animate-drift absolute -top-24 -right-24 size-72 rounded-full bg-violet-500/30 blur-3xl"
        />
        {/* key forces a re-mount so the content animates in on every switch */}
        <div key={active} className="relative">
          <p className="enter text-xs font-semibold uppercase tracking-[0.2em] text-gold" style={{ "--i": 0 } as React.CSSProperties}>
            Sample question
          </p>
          <p className="enter mt-3 font-serif text-2xl leading-snug md:text-[28px]" style={{ "--i": 1 } as React.CSSProperties}>
            {d.question}
          </p>
          <div className="mt-8 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#cbc4e8]">
              What you see as the adviser
            </p>
            <Visual visual={d.visual} />
            <p className="mt-5 text-sm text-[#cbc4e8]">{d.visual.caption}</p>
          </div>
          <p className="mt-4 text-xs text-[#9d95c4]">Illustrative data.</p>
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
              <span className="tabular-nums text-[#cbc4e8]">{b.value}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className={`grow-x h-full rounded-full ${b.muted ? "bg-white/35" : "bg-gold"}`}
                style={{ width: `${b.value}%`, animationDelay: `${200 + i * 120}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="mt-5 space-y-6">
      {visual.scales.map((s, i) => (
        <li key={s.left}>
          <div className="flex justify-between text-sm text-[#cbc4e8]">
            <span>{s.left}</span>
            <span>{s.right}</span>
          </div>
          <div className="relative mt-2 h-1.5 rounded-full bg-white/15">
            <span
              className="scale-marker absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-gold ring-4 ring-gold/25"
              style={{ "--to": `${s.value}%`, animationDelay: `${200 + i * 140}ms` } as React.CSSProperties}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
