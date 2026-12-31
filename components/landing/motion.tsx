"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/** The bottom of the screen that doesn't count as "in view" yet, so nothing glides unseen at the edge. */
const EDGE = 0.15;
const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

/**
 * Shows every [data-reveal] element on the page once it is properly in view:
 * 40% of it, or for tall elements 30% of the screen, above the bottom edge.
 * Mounted once per page, so sections can stay Server Components and only add a
 * `data-reveal` attribute. For cards, charts and photos, never headings or body
 * copy: see Motion in globals.css.
 */
export function RevealObserver() {
  useEffect(() => {
    const waiting = new Set(document.querySelectorAll("[data-reveal]:not([data-shown])"));
    const show = (el: Element) => {
      el.setAttribute("data-shown", "");
      observer.unobserve(el);
      waiting.delete(el);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const needed = Math.min(entry.boundingClientRect.height * 0.4, window.innerHeight * 0.3);
          if (entry.intersectionRect.height >= needed) show(entry.target);
        }
      },
      { rootMargin: `0px 0px -${EDGE * 100}% 0px`, threshold: THRESHOLDS },
    );
    waiting.forEach((el) => observer.observe(el));

    // At the end of the page there is no more scrolling, so show whatever is left on screen.
    const onScroll = () => {
      if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 4) return;
      waiting.forEach((el) => {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight && box.bottom > 0) show(el);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/** Counts from 0 to `value` once the element is on screen. */
export function CountUp({
  value,
  duration = 900,
  suffix = "",
}: {
  value: number;
  duration?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Inside a card that hasn't glided in yet: wait for it, so the count is seen.
      const card = el.closest("[data-reveal]");
      let start = performance.now();
      const tick = (now: number) => {
        if (card && !card.hasAttribute("data-shown")) start = now;
        const t = Math.min(1, Math.max(0, now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(Math.round(value * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      setShown(0);
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {reduced ? value : shown}
      {suffix}
    </span>
  );
}

/** Thin accent bar at the top of the viewport showing scroll progress. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-(--tier-accent)"
    />
  );
}

/** Adds a shadow to the sticky header once the page has scrolled. */
export function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

/** Sticky header that lifts with a shadow once scrolled, with a scroll progress line. */
export function StickyHeader({ children }: { children: React.ReactNode }) {
  const scrolled = useScrolled();
  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/85 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "border-line shadow-lg shadow-black/5" : "border-transparent"
      }`}
    >
      {children}
      <ScrollProgress />
    </header>
  );
}
