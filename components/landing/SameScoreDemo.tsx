"use client";

import { useState } from "react";
import { SAME_SCORE_DEMO } from "@/lib/tiers";

/**
 * Two clients with the same risk score. The toggle reveals the behavioural
 * profile behind each score: the core argument for PlanPrompt.
 */
export function SameScoreDemo() {
  const [revealed, setRevealed] = useState(false);
  const { score, clients } = SAME_SCORE_DEMO;

  return (
    <div>
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="text-sm font-medium text-ink-muted" aria-live="polite">
          {revealed
            ? "Same score. Completely different advice."
            : `Two clients. Both scored ${score}/100 on risk.`}
        </p>
        <div
          role="radiogroup"
          aria-label="What to show"
          className="relative grid grid-cols-2 rounded-full bg-paper-soft p-1 ring-1 ring-line"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-(--tier-accent) shadow transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
              revealed ? "translate-x-full" : ""
            }`}
          />
          {[
            { on: false, label: "Risk score only" },
            { on: true, label: "The whole person" },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              role="radio"
              aria-checked={revealed === opt.on}
              onClick={() => setRevealed(opt.on)}
              className={`relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 sm:px-5 ${
                revealed === opt.on ? "text-white" : "text-ink-muted hover:text-ink"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {clients.map((c, ci) => (
          <article
            key={c.name}
            className={`rounded-2xl border bg-white p-6 transition-all duration-500 md:p-7 ${
              revealed
                ? "border-(--tier-accent)/30 shadow-xl shadow-(--tier-accent)/10"
                : "border-line shadow-sm"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold">{c.name}</h3>
                <p
                  className={`text-sm font-medium text-(--tier-accent-ink) transition-all duration-500 ${
                    revealed ? "opacity-100" : "opacity-0 blur-sm"
                  }`}
                  aria-hidden={!revealed}
                >
                  {c.archetype}
                </p>
              </div>
              <div className="text-right">
                <p className="font-serif text-4xl font-semibold leading-none">{score}</p>
                <p className="mt-1 text-xs text-ink-muted">risk score</p>
              </div>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-paper-soft ring-1 ring-line">
              <div className="h-full rounded-full bg-ink/25" style={{ width: `${score}%` }} />
            </div>

            {/* Collapsible profile: grid-rows trick animates height smoothly */}
            <div
              className={`grid transition-[grid-template-rows] duration-600 ease-[cubic-bezier(.2,.8,.2,1)] ${
                revealed ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden" inert={!revealed}>
                <dl className="mt-5 divide-y divide-line border-y border-line">
                  {c.traits.map((t, i) => (
                    <div
                      key={t.label}
                      className={`flex justify-between gap-4 py-2.5 text-sm transition-all duration-500 ${
                        revealed ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"
                      }`}
                      style={{ transitionDelay: revealed ? `${150 + i * 80 + ci * 60}ms` : "0ms" }}
                    >
                      <dt className="text-ink-muted">{t.label}</dt>
                      <dd className="text-right font-medium">{t.value}</dd>
                    </div>
                  ))}
                </dl>
                <p
                  className={`mt-4 rounded-xl bg-(--tier-tint) px-4 py-3 text-sm font-medium text-ink transition-all duration-500 ${
                    revealed ? "scale-100 opacity-100" : "scale-95 opacity-0"
                  }`}
                  style={{ transitionDelay: revealed ? `${520 + ci * 60}ms` : "0ms" }}
                >
                  <span className="text-(--tier-accent-ink)">Advice: </span>
                  {c.advice}
                </p>
              </div>
            </div>

            {!revealed && (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="mt-5 text-sm font-semibold text-(--tier-accent-ink) underline-offset-4 hover:underline"
              >
                What&apos;s behind this score? →
              </button>
            )}
          </article>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-ink-muted">Illustrative clients. Not real people.</p>
    </div>
  );
}
