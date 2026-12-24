"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HERO_CHALLENGE, SAME_SCORE_DEMO } from "@/lib/tiers";
import { MARKET_FALL_EVENT } from "./HeroLandscape";

const { score, clients } = SAME_SCORE_DEMO;
const answer = clients.findIndex((c) => c.reaction === "down");

/**
 * The hook in the general hero: two clients who look identical on paper, and one
 * question the score can't answer. Guessing flips both cards to show how each
 * client reacts. Both faces share a grid cell, so nothing on the page moves.
 */
export function HeroChallenge() {
  const [guess, setGuess] = useState<number | null>(null);
  const resultRef = useRef<HTMLParagraphElement>(null);
  const revealed = guess !== null;

  function makeGuess(i: number) {
    setGuess(i);
    window.dispatchEvent(new Event(MARKET_FALL_EVENT));
  }

  // The guessed button is gone after the flip, so move focus to the result.
  useEffect(() => {
    if (revealed) resultRef.current?.focus({ preventScroll: true });
  }, [revealed]);

  return (
    <div className="rounded-2xl bg-white p-5 text-ink shadow-2xl shadow-black/25 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-ink-muted">{HERO_CHALLENGE.setup}</p>
          <h2 className="mt-1 font-heading text-2xl leading-tight font-medium sm:text-[28px]">{HERO_CHALLENGE.question}</h2>
        </div>
        <svg viewBox="0 0 72 44" className="mt-1 w-16 shrink-0 sm:w-[72px]" aria-hidden="true">
          <path
            d="M2 10 L14 6 L24 12 L34 8 L44 22 L52 20 L68 40"
            pathLength={1}
            fill="none"
            stroke="var(--gold-deep)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="market-fall"
          />
        </svg>
      </div>

      <div className="guess-cards mt-5 grid grid-cols-2 gap-3 sm:gap-4">
        {clients.map((c, i) => {
          const sells = c.reaction === "down";
          return (
            <div key={c.name} className="perspective-distant">
              <div
                className={`grid h-full transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] transform-3d ${revealed ? "rotate-y-180" : ""}`}
                style={{ transitionDelay: revealed && i !== guess ? "150ms" : "0ms" }}
              >
                {/* Front: all a risk score tells you */}
                <button
                  type="button"
                  onClick={() => makeGuess(i)}
                  inert={revealed}
                  style={{ "--i": i } as CSSProperties}
                  className="guess-card group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-line bg-paper-soft px-3 py-5 text-center transition-colors [grid-area:1/1] backface-hidden hover:border-brand hover:bg-lavender focus-visible:border-brand focus-visible:bg-lavender"
                >
                  <span className="font-semibold">{c.name}</span>
                  <span className="mt-0.5 text-xs text-ink-muted">Age {c.age}</span>
                  <span className="mt-2 font-heading text-5xl leading-none font-medium">{score}</span>
                  <span className="mt-1 text-xs text-ink-muted">risk score</span>
                  <span className="guess-cta mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-deep px-2 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-deep/30 transition group-hover:bg-brand">
                    Pick {c.name}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                  </span>
                </button>

                {/* Back: what the score left out */}
                <div
                  aria-hidden={!revealed}
                  className={`flex rotate-y-180 flex-col rounded-xl border-2 px-3 py-4 [grid-area:1/1] backface-hidden sm:px-4 ${
                    sells ? "border-gold-deep/50 bg-gold-tint" : "border-brand/40 bg-lavender"
                  }`}
                >
                  <span className="text-sm font-semibold">
                    {c.name} <span className="text-xs font-normal text-ink-muted">Age {c.age}</span>
                  </span>
                  <span className={`mt-1 font-heading text-lg leading-tight font-medium sm:text-xl ${sells ? "text-gold-ink" : "text-brand-deep"}`}>
                    {c.traits[3].value}
                  </span>
                  <span className="mt-auto pt-3 text-xs text-ink-muted">What matters most</span>
                  <span className="text-sm leading-snug font-medium">{c.traits[0].value}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 grid" aria-live="polite">
        <p className={`self-center text-center text-sm text-ink-muted transition-opacity [grid-area:1/1] ${revealed ? "opacity-0" : ""}`} aria-hidden={revealed}>
          {HERO_CHALLENGE.prompt}
        </p>
        <div className={`transition-opacity delay-500 duration-500 [grid-area:1/1] ${revealed ? "" : "opacity-0"}`} inert={!revealed}>
          <p ref={resultRef} tabIndex={-1} className="font-heading text-lg leading-snug font-medium outline-none">
            {guess === null || guess === answer ? HERO_CHALLENGE.right : HERO_CHALLENGE.wrong}
          </p>
          <a href="#problem" className="group mt-2 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
            {HERO_CHALLENGE.next}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
          </a>
        </div>
      </div>
    </div>
  );
}
