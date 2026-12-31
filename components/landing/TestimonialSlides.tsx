"use client";

import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/lib/tiers";
import { usePrefersReducedMotion } from "./motion";

/** How long each quote stays up before the slideshow moves on (ms). */
const DURATION = 7000;
const COUNT = TESTIMONIALS.length;

/**
 * The testimonials, one at a time. Quotes fade into each other in place, so the
 * text never moves sideways. The only thing on the site that moves by itself: it
 * plays while on screen, waits while the pointer is on the quote, and has a pause
 * button. Arrows, dots and swipes also pause it. With reduced motion it starts paused.
 */
export function TestimonialSlides() {
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  /** null until the visitor presses pause or play, or picks a quote. */
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const reduced = usePrefersReducedMotion();
  const on = choice === null ? !reduced : choice === "play";
  const playing = on && visible && !held;

  function show(i: number) {
    setChoice("pause");
    setActive((i + COUNT) % COUNT);
  }

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((active + 1) % COUNT), DURATION);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const arrow =
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-lg text-ink transition hover:border-(--tier-accent) hover:text-(--tier-accent-ink)";

  return (
    <div ref={rootRef} role="region" aria-roledescription="carousel" aria-label="Testimonials">
      <div
        className="grid"
        aria-live={on ? "off" : "polite"}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const moved = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(moved) > 48) show(active + (moved < 0 ? 1 : -1));
        }}
      >
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.quote}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${COUNT}`}
            aria-hidden={i !== active}
            inert={i !== active}
            // The old quote fades out before the new one fades in, so two never overlap.
            className={`flex flex-col items-center justify-center px-1 text-center transition-opacity duration-300 [grid-area:1/1] ${
              i === active ? "delay-300" : "opacity-0"
            }`}
          >
            <span aria-hidden="true" className="block h-14 font-heading text-8xl leading-none text-gold-deep">
              “
            </span>
            <blockquote className="max-w-3xl font-heading text-2xl leading-snug text-ink md:text-3xl">{t.quote}</blockquote>
            <figcaption className="mt-6 text-sm text-ink-muted">
              <span className="font-semibold text-ink">{t.name}</span>, {t.role}
              {t.sample && <span className="mt-1 block text-xs">Sample quote, for illustration</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button type="button" aria-label="Previous testimonial" onClick={() => show(active - 1)} className={arrow}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="flex">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.quote}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === active}
              onClick={() => show(i)}
              className="group flex h-11 cursor-pointer items-center px-1.5"
            >
              <span
                className={`h-2.5 rounded-full transition-all duration-200 ${i === active ? "w-7 bg-(--tier-accent)" : "w-2.5 bg-ink/25 group-hover:bg-ink/45"}`}
              />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next testimonial" onClick={() => show(active + 1)} className={arrow}>
          <span aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          aria-label={on ? "Pause testimonials" : "Play testimonials"}
          onClick={() => setChoice(on ? "pause" : "play")}
          className={arrow}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            {on ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 3l8 5-8 5z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
