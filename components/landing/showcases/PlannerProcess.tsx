"use client";

import { useEffect, useRef, useState } from "react";
import { PLANNER_FILE, PLANNER_STEPS } from "@/lib/showcase";
import { usePrefersReducedMotion } from "../motion";

const STEP_MS = 2600;

/**
 * Onboarding timeline next to the client file it produces. Plays through once
 * when it comes on screen; clicking a step takes over.
 */
export function PlannerProcess() {
  const [current, setCurrent] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const last = PLANNER_STEPS.length - 1;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !inView || reduced || current >= last) return;
    const id = setTimeout(() => setCurrent((c) => c + 1), STEP_MS);
    return () => clearTimeout(id);
  }, [auto, inView, reduced, current, last]);

  function go(i: number) {
    setAuto(false);
    setCurrent(i);
  }

  const done = current + 1;

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      {/* Timeline */}
      <div className="rounded-3xl bg-white p-5 ring-1 ring-line sm:p-7">
        <ol className="relative">
          {PLANNER_STEPS.map((s, i) => {
            const state = i < current ? "done" : i === current ? "current" : "todo";
            return (
              <li key={s.title} className="relative pb-5 pl-12 last:pb-0">
                {/* Track */}
                {i < last && (
                  <span aria-hidden="true" className="absolute top-9 bottom-0 left-[17px] w-0.5 bg-line">
                    <span
                      className="block h-full origin-top bg-(--tier-accent) transition-transform duration-300"
                      style={{ transform: `scaleY(${i < current ? 1 : 0})` }}
                    />
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={state === "current" ? "step" : undefined}
                  className="group w-full text-left"
                >
                  <span
                    className={`absolute top-0 left-0 flex size-9 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 ${
                      state === "done"
                        ? "bg-(--tier-accent) text-white"
                        : state === "current"
                          ? "bg-(--tier-accent) text-white ring-4 ring-(--tier-accent)/20"
                          : "bg-paper-soft text-ink-muted ring-1 ring-line group-hover:ring-(--tier-accent)/40"
                    }`}
                  >
                    {state === "done" ? "✓" : i + 1}
                  </span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-(--tier-accent-ink)">{s.when}</span>
                  <span className={`block font-semibold transition-colors ${state === "todo" ? "text-ink-muted" : "text-ink"}`}>
                    {s.title}
                  </span>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                      state === "current" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-1 text-sm leading-relaxed text-ink-muted">{s.body}</span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => go(Math.max(0, current - 1))}
            disabled={current === 0}
            className="text-sm font-medium text-ink-muted hover:text-ink disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => go(current >= last ? 0 : current + 1)}
            className="rounded-lg bg-(--tier-accent) px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
          >
            {current >= last ? "Start again" : "Next step →"}
          </button>
        </div>
      </div>

      {/* Client file */}
      <div className="relative">
        <div className="absolute inset-x-4 -bottom-2 h-full rounded-3xl bg-white/60 ring-1 ring-line" aria-hidden="true" />
        <div className="relative rounded-3xl bg-white p-6 shadow-xl shadow-black/5 ring-1 ring-line sm:p-7">
          <div className="flex items-start justify-between gap-3 border-b border-dashed border-line pb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Client file</p>
              <p className="mt-1 text-lg font-semibold">{PLANNER_FILE.client}</p>
              <p className="text-sm text-(--tier-accent-ink)">{PLANNER_FILE.archetype}</p>
            </div>
            <span className="rounded-md border border-(--tier-accent)/40 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-(--tier-accent-ink)">
              {done === PLANNER_STEPS.length ? "Complete" : `${done} of ${PLANNER_STEPS.length}`}
            </span>
          </div>

          <dl className={`mt-4 space-y-2 text-sm transition-opacity duration-300 ${current >= 1 ? "opacity-100" : "opacity-30"}`}>
            {PLANNER_FILE.fields.map((f) => (
              <div key={f.label} className="flex justify-between gap-3">
                <dt className="text-ink-muted">{f.label}</dt>
                <dd className="text-right font-medium">{current >= 1 ? f.value : "Pending"}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-ink-muted">On record</p>
          <ul className="mt-2 space-y-2" aria-live="polite">
            {PLANNER_STEPS.map((s, i) => {
              const ok = i <= current;
              return (
                <li key={s.record} className="flex items-center gap-3 text-sm">
                  <span
                    aria-hidden="true"
                    className={`flex size-5 shrink-0 items-center justify-center rounded border text-[11px] font-bold transition-all duration-300 ${
                      ok ? "scale-100 border-(--tier-accent) bg-(--tier-accent) text-white" : "border-line text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span className={ok ? "text-ink" : "text-ink-muted/60"}>
                    {s.record}
                    <span className="sr-only">{ok ? " (done)" : " (not yet)"}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-paper-soft ring-1 ring-line">
            <div
              className="h-full rounded-full bg-(--tier-accent) transition-[width] duration-300"
              style={{ width: `${(done / PLANNER_STEPS.length) * 100}%` }}
            />
          </div>
          <p className="mt-3 text-xs text-ink-muted">Illustrative client. Not a real record.</p>
        </div>
      </div>
    </div>
  );
}
