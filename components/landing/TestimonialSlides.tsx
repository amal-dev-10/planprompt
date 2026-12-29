"use client";

import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/lib/tiers";
import { usePrefersReducedMotion } from "./motion";

/** How long each quote stays up before the slideshow moves on (ms). */
const DURATION = 7000;
const COUNT = TESTIMONIALS.length;

/**
 * The testimonials as a slideshow: swipe, arrows or dots. It moves on by itself
 * while on screen, waits while the pointer or focus is on it, and stops for good
 * once the visitor takes over. With reduced motion it never moves by itself.
 */
export function TestimonialSlides() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduced = usePrefersReducedMotion();
  const playing = visible && !held && !stopped && !reduced;

  function show(i: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: ((i + COUNT) % COUNT) * track.clientWidth, behavior: reduced ? "instant" : "smooth" });
  }

  function choose(i: number) {
    setStopped(true);
    show(i);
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
    const timer = setTimeout(() => {
      const track = trackRef.current;
      track?.scrollTo({ left: ((active + 1) % COUNT) * track.clientWidth, behavior: "smooth" });
    }, DURATION);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const arrow =
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-lg text-ink transition hover:border-(--tier-accent) hover:text-(--tier-accent-ink)";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        ref={trackRef}
        onPointerDown={() => setStopped(true)}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && setStopped(true)}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.quote}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${COUNT}`}
            inert={i !== active}
            className={`flex w-full shrink-0 snap-center snap-always flex-col items-center justify-center px-1 text-center transition-opacity duration-500 ${i === active ? "" : "opacity-30"}`}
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
        <button type="button" aria-label="Previous testimonial" onClick={() => choose(active - 1)} className={arrow}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="flex">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.quote}
              type="button"
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === active}
              onClick={() => choose(i)}
              className="group flex h-11 cursor-pointer items-center px-1.5"
            >
              <span
                className={`h-2.5 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-(--tier-accent)" : "w-2.5 bg-ink/25 group-hover:bg-ink/45"}`}
              />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Next testimonial" onClick={() => choose(active + 1)} className={arrow}>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
