"use client";

import { AnimalIcon } from "@/components/Brand";
import { useEffect, useRef, useState } from "react";
import { TIER_GROUPS, type TierSlug } from "@/lib/tiers";

/**
 * Header button showing the visitor's current type, with a dropdown to switch
 * type or go back to the general page. Disclosure pattern: a button that
 * shows and hides a list of links.
 */
export function TypeMenu({ active }: { active: TierSlug }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const current = TIER_GROUPS.find((g) => g.slug === active)!;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="type-menu"
        aria-label={`Viewing as ${current.name}. Change type`}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 rounded-full py-1.5 pr-2.5 pl-1.5 text-sm sm:gap-2 sm:pr-3 font-semibold ring-1 transition ${
          open
            ? "bg-(--tier-tint) text-(--tier-accent-ink) ring-(--tier-accent)/40"
            : "bg-(--tier-tint) text-(--tier-accent-ink) ring-transparent hover:ring-(--tier-accent)/30"
        }`}
      >
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-full bg-(--tier-accent) text-white"
        >
          <AnimalIcon name={current.pick.icon} className="size-4.5" />
        </span>
        {/* Phones: icon only (the button's aria-label names the type) */}
        <span className="hidden whitespace-nowrap sm:inline">
          {current.name}
          <span className="hidden lg:inline"> view</span>
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          aria-hidden="true"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div
          id="type-menu"
          className="quiz-pop fixed inset-x-4 top-20 z-50 sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-80 origin-top-right overflow-hidden rounded-2xl bg-white p-2 text-ink shadow-2xl shadow-black/15 ring-1 ring-line"
        >
          <p className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wider text-ink-muted">
            View the site as
          </p>
          <ul>
            {TIER_GROUPS.map((g) => {
              const isCurrent = g.slug === active;
              return (
                <li key={g.slug}>
                  {/* Plain <a>: a full request lets proxy.ts update the remembered type. */}
                  <a
                    href={`/for/${g.slug}`}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${
                      isCurrent ? "bg-(--tier-tint)" : "hover:bg-paper-soft"
                    }`}
                  >
                    <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lavender text-brand-deep">
                      <AnimalIcon name={g.pick.icon} className="size-6" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold">{g.plural}</span>
                      <span className="block truncate text-xs text-ink-muted">“{g.pick.line}”</span>
                    </span>
                    {isCurrent && (
                      <span aria-hidden="true" className="text-sm font-bold text-(--tier-accent-ink)">
                        ✓
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-1 border-t border-line pt-1">
            {/* Full request on purpose, so proxy.ts can clear the remembered type. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/?tier=reset"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink-muted transition hover:bg-paper-soft hover:text-ink"
            >
              Show the general page
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
