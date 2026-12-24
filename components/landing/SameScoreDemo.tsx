"use client";

import { useEffect, useRef, useState } from "react";
import { SAME_SCORE_DEMO } from "@/lib/tiers";
import { usePrefersReducedMotion } from "./motion";

/**
 * "Same score, different people", told as a short animation that plays when
 * the section scrolls into view. Each client's risk score sits in the middle of
 * a ring; the ring then fills in, one dimension at a time, with everything the
 * score leaves out, and ends on two very different pieces of advice.
 *
 * Visitors can jump to any step or replay it. With reduced motion, the finished
 * picture shows straight away.
 */

/** One step per ring segment, plus the opening (score only) and the close (advice). */
const STEPS = [
  { label: "Score", caption: (score: number) => `Two clients. Both scored ${score}/100 on risk. On paper, they look the same.` },
  { label: "Values", caption: () => "Values: what their money is really for." },
  { label: "Priorities", caption: () => "Priorities: which goal wins when goals compete." },
  { label: "Decision style", caption: () => "Decision style: how they make up their minds." },
  { label: "Under pressure", caption: () => "Under pressure: what they do when markets fall 20%." },
  { label: "Advice", caption: () => "Same score. Completely different advice." },
] as const;

const FINAL = STEPS.length - 1;
/** How long each step stays on screen while playing (ms). */
const DURATION = [2200, 1700, 1700, 1700, 2000, 0];

/** Ring segments, in step order (steps 1–4). Colours stay the same for both clients. */
const SEGMENTS = [
  { name: "Values", color: "#947231" },
  { name: "Priorities", color: "#7b3fa0" },
  { name: "Decision style", color: "#4a1a6b" },
  { name: "Under pressure", color: "#b07fd8" },
];

export function SameScoreDemo() {
  const { score, clients } = SAME_SCORE_DEMO;
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(false);
  const started = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const shown = reduced ? FINAL : phase;

  // Start playing the first time most of the demo is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          observer.disconnect();
          setPlaying(true);
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  // Advance one step at a time while playing.
  useEffect(() => {
    if (!playing || reduced) return;
    const timer = setTimeout(() => {
      const next = Math.min(phase + 1, FINAL);
      setPhase(next);
      if (next === FINAL) setPlaying(false);
    }, DURATION[phase]);
    return () => clearTimeout(timer);
  }, [playing, phase, reduced]);

  function jumpTo(i: number) {
    started.current = true;
    setPlaying(false);
    setPhase(i);
  }

  function replay() {
    started.current = true;
    setPhase(0);
    setPlaying(true);
  }

  const differs = shown >= 1;

  return (
    <div ref={rootRef}>
      <p aria-live="polite" className="min-h-14 text-center font-heading text-xl font-medium text-ink sm:min-h-0 sm:text-2xl">
        <span key={shown} className="enter inline-block">
          {STEPS[shown].caption(score)}
        </span>
      </p>

      <div className="mt-6 grid grid-cols-2 items-start gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6">
        {clients.map((c, ci) => (
          <ClientCard key={c.name} client={c} score={score} shown={shown} order={ci === 0 ? "lg:order-1" : "lg:order-3"} />
        ))}

        {/* Between the cards: "=" while only the score is visible, then "≠" */}
        <div className="order-first col-span-2 flex items-center justify-center lg:order-2 lg:col-span-1 lg:flex-col" aria-hidden="true">
          <div
            className={`relative flex size-11 items-center justify-center rounded-full font-heading text-2xl sm:size-14 sm:text-3xl font-semibold shadow-lg transition-all duration-500 ${
              differs ? "bg-(--tier-accent) text-white shadow-(--tier-accent)/30" : "bg-white text-ink ring-1 ring-line"
            }`}
          >
            <span key={differs ? "ne" : "eq"} className="enter">
              {differs ? "≠" : "="}
            </span>
            {differs && <span className="absolute inset-0 animate-ping rounded-full bg-(--tier-accent)/30 [animation-iteration-count:2]" />}
          </div>
          <p className="ml-3 text-xs font-semibold tracking-wider text-ink-muted uppercase lg:mt-3 lg:ml-0 lg:w-20 lg:text-center">
            {differs ? "Different people" : "Same score"}
          </p>
        </div>
      </div>

      {/* Step bar: shows progress while playing; any step can be picked */}
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <ol className="flex flex-wrap justify-center gap-x-1 gap-y-3" aria-label="Steps">
          {STEPS.map((s, i) => {
            const done = i < shown;
            const current = i === shown;
            return (
              <li key={s.label}>
                <button
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-current={current ? "step" : undefined}
                  className="group flex w-24 flex-col gap-1.5 px-1 text-left sm:w-28"
                >
                  <span className="relative h-1 overflow-hidden rounded-full bg-line">
                    <span
                      key={`${i}-${shown}-${playing}`}
                      className={`absolute inset-y-0 left-0 rounded-full bg-(--tier-accent) ${
                        done || (current && (!playing || i === FINAL)) ? "w-full" : current ? "step-fill" : "w-0"
                      }`}
                      style={current && playing ? { animationDuration: `${DURATION[i]}ms` } : undefined}
                    />
                  </span>
                  <span
                    className={`text-xs font-semibold transition-colors ${
                      current ? "text-(--tier-accent-ink)" : done ? "text-ink" : "text-ink-muted group-hover:text-ink"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={replay}
          className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-(--tier-accent-ink) ring-1 ring-(--tier-accent)/30 transition hover:bg-(--tier-tint) ${
            playing ? "invisible" : ""
          }`}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Replay
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-ink-muted">Illustrative clients. Not real people.</p>
    </div>
  );
}

type Client = (typeof SAME_SCORE_DEMO)["clients"][number];

function ClientCard({ client: c, score, shown, order }: { client: Client; score: number; shown: number; order: string }) {
  const whole = shown === FINAL;
  return (
    <article
      className={`rounded-2xl border bg-white p-3 transition-all duration-700 sm:p-6 ${order} ${
        shown >= 1 ? "border-(--tier-accent)/25 shadow-xl shadow-(--tier-accent)/10" : "border-line shadow-sm"
      }`}
    >
      <div className="flex flex-col items-start gap-1 sm:flex-row sm:justify-between sm:gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink sm:text-lg">{c.name}</h3>
          <p className="text-xs text-ink-muted sm:text-sm">Age {c.age}</p>
        </div>
        <span
          className={`rounded-full bg-(--tier-tint) px-2 py-0.5 text-[10px] leading-tight font-semibold sm:px-3 sm:py-1 sm:text-xs text-(--tier-accent-ink) transition-all duration-500 ${
            whole ? "scale-100 opacity-100" : "scale-90 opacity-0 blur-sm"
          }`}
        >
          {c.archetype}
        </span>
      </div>

      <div className="mt-3 grid items-center gap-3 sm:mt-4 sm:gap-5 lg:grid-cols-[148px_1fr]">
        <ScoreRing score={score} shown={shown} />

        <dl className="space-y-1 sm:space-y-2">
          {c.traits.map((t, i) => {
            const step = i + 1;
            const visible = shown >= step;
            const current = shown === step;
            const seg = SEGMENTS[i];
            const isReaction = i === SEGMENTS.length - 1;
            return (
              <div
                key={t.label}
                className={`rounded-lg px-1.5 py-1.5 transition-all sm:px-3 sm:py-2 duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
                  visible ? "translate-x-0 opacity-100" : "translate-x-3 opacity-0"
                } ${current ? "bg-(--tier-tint)" : "bg-transparent"}`}
              >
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
                      } ${visible ? "bounce-in" : ""}`}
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

      <p
        className={`mt-3 rounded-xl bg-brand-deep px-3 py-2.5 text-xs leading-snug font-medium text-white sm:mt-4 sm:px-4 sm:py-3 sm:text-sm transition-all duration-500 ${
          whole ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-95 opacity-0"
        }`}
      >
        <span className="text-gold">Advice: </span>
        {c.advice}
      </p>
    </article>
  );
}

/** The score in the middle; four segments around it fill in as each dimension is revealed. */
function ScoreRing({ score, shown }: { score: number; shown: number }) {
  const r = 62;
  const circumference = 2 * Math.PI * r;
  const gap = 6;
  const arc = circumference / SEGMENTS.length - gap;
  const scoreOnly = shown === 0;

  return (
    <div className="relative mx-auto size-[104px] sm:size-[148px]">
      <svg viewBox="0 0 148 148" className="size-full -rotate-90" aria-hidden="true">
        {/* Track */}
        <circle cx="74" cy="74" r={r} fill="none" stroke="var(--line)" strokeWidth="10" />
        {SEGMENTS.map((seg, i) => {
          const visible = shown >= i + 1;
          return (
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
              strokeDashoffset={visible ? 0 : arc}
              transform={`rotate(${(360 / SEGMENTS.length) * i + 3} 74 74)`}
              className="transition-[stroke-dashoffset] duration-900 ease-[cubic-bezier(.2,.8,.2,1)]"
            />
          );
        })}
        {/* The score alone, as a thin inner bar, while it's all we know */}
        <circle
          cx="74"
          cy="74"
          r={46}
          fill="none"
          stroke="var(--ink)"
          strokeOpacity={scoreOnly ? 0.25 : 0.08}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * 2 * Math.PI * 46} ${2 * Math.PI * 46}`}
          className="transition-[stroke-opacity] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={`font-heading font-medium leading-none text-ink transition-all duration-700 ${scoreOnly ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}
        >
          {score}
        </span>
        <span className="mt-0.5 text-[10px] font-medium text-ink-muted sm:mt-1 sm:text-[11px]">risk score</span>
        <span
          className={`mt-0.5 text-[8px] font-semibold tracking-wider sm:text-[10px] text-(--tier-accent-ink) uppercase transition-opacity duration-500 ${
            shown === FINAL ? "opacity-100" : "opacity-0"
          }`}
        >
          + the person
        </span>
      </div>
    </div>
  );
}
