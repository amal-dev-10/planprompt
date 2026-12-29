"use client";

import { AnimalIcon } from "@/components/Brand";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { QUIZ_DISMISSED_COOKIE, TIER_GROUPS, type TierGroup, type TierSlug } from "@/lib/tiers";

export const OPEN_PICKER_EVENT = "pp:open-picker";
/** A short pause once the visitor has scrolled past the Problem section, so the picker doesn't cut off a scroll. */
const OPEN_DELAY_MS = 800;
/** How long a skip is remembered, so the picker doesn't show on every visit. */
const DISMISS_DAYS = 180;
/** How long the chosen card celebrates before the page changes. */
const SELECT_MS = 750;

const CARD: Record<TierGroup["card"], { card: string; detail: string; name: string }> = {
  gold: { card: "bg-gold-deep text-white", detail: "text-white", name: "text-white" },
  orchid: { card: "bg-brand text-white", detail: "text-white/90", name: "text-white/90" },
  white: { card: "bg-white text-brand-deep ring-1 ring-line", detail: "text-ink-muted", name: "text-brand" },
  heather: { card: "bg-heather text-brand-deep", detail: "text-ink", name: "text-brand-deep" },
};

/**
 * One-click welcome picker: four cards, one per adviser type. The visitor picks
 * the one that sounds like them and lands on that tier's page (proxy.ts
 * remembers the tier from there).
 *
 * Opens once a visitor on the general page has scrolled past the Problem section,
 * so it never covers the hero challenge or the Problem animation. Doesn't open if
 * they jumped to a section from a link (e.g. How it works), or if
 * they have picked a type (they never see the general page) or skipped it before. Also opens on `?quiz=1` or the OPEN_PICKER_EVENT window event.
 */
export function TypePicker() {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [chosen, setChosen] = useState<TierSlug | null>(null);
  const [openCount, setOpenCount] = useState(0);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setChosen(null);
    setOpenCount((n) => n + 1);
    dialog.showModal();
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      const problem = document.getElementById("problem");
      if (!problem || problem.getBoundingClientRect().bottom > window.innerHeight * 0.3) return;
      window.removeEventListener("scroll", onScroll);
      // They jumped to a section from a menu link: don't cover what they asked for.
      if (window.location.hash && window.location.hash !== "#problem") return;
      timer = setTimeout(() => {
        // They may have opened and skipped it from the header in the meantime.
        if (!document.cookie.includes(`${QUIZ_DISMISSED_COOKIE}=`)) open();
      }, OPEN_DELAY_MS);
    };
    if (url.searchParams.has("quiz")) {
      url.searchParams.delete("quiz");
      window.history.replaceState(null, "", url);
      timer = setTimeout(open, 300);
    } else if (!document.cookie.includes(`${QUIZ_DISMISSED_COOKIE}=`)) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener(OPEN_PICKER_EVENT, open);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(OPEN_PICKER_EVENT, open);
    };
  }, [open]);

  function dismiss() {
    if (chosen) return;
    document.cookie = `${QUIZ_DISMISSED_COOKIE}=1; path=/; max-age=${DISMISS_DAYS * 86400}; samesite=lax`;
    dialogRef.current?.close();
  }

  function choose(tier: TierSlug) {
    if (chosen) return;
    setChosen(tier);
    setTimeout(() => {
      // proxy.ts sets the tier cookie on this navigation's request.
      router.push(`/for/${tier}`);
      dialogRef.current?.close();
    }, SELECT_MS);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="picker-title"
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
      className="quiz-dialog m-0 mt-auto max-h-[92dvh] w-full max-w-none bg-transparent p-0 backdrop:bg-night/70 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-4xl"
    >
      <div
        key={openCount}
        className="quiz-pop relative overflow-hidden rounded-t-3xl bg-white text-ink shadow-2xl sm:rounded-3xl"
      >
        <div className="relative px-6 pt-6 pb-1 text-center sm:px-10 sm:pt-9 sm:pb-2">
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close and show the general site"
            className="absolute top-4 right-4 rounded-full p-2 text-ink-muted transition hover:bg-paper-soft hover:text-ink"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <p className="enter text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink" style={{ "--i": 0 } as React.CSSProperties}>
            Personalise your visit
          </p>
          <h2
            id="picker-title"
            className="enter mt-2 font-heading text-2xl font-medium sm:text-3xl"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            Which one sounds most like you?
          </h2>
          <p className="enter mt-2 text-ink-muted" style={{ "--i": 2 } as React.CSSProperties}>
            Pick one and we&apos;ll tailor the site to how you advise.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-3 p-5 sm:gap-4 sm:p-8 md:grid-cols-4">
          {TIER_GROUPS.map((g, i) => {
            const s = CARD[g.card];
            const isChosen = chosen === g.slug;
            const faded = chosen !== null && !isChosen;
            return (
              <li
                key={g.slug}
                className="enter"
                style={{ "--i": 3 + i } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => choose(g.slug)}
                  disabled={chosen !== null}
                  aria-label={`${g.pick.line} ${g.name}: ${g.pick.detail}`}
                  className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl p-4 text-left transition duration-500 ease-[cubic-bezier(.2,.8,.2,1)] sm:p-5 ${s.card} ${
                    isChosen
                      ? "z-10 scale-[1.04] shadow-2xl ring-4 ring-gold"
                      : faded
                        ? "scale-95 opacity-30"
                        : "hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/20 focus-visible:-translate-y-1.5"
                  }`}
                >
                  {/* Shine sweep on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/25 transition-transform duration-700 ease-out group-hover:translate-x-[400%]"
                  />
                  <AnimalIcon name={g.pick.icon} className="hover-wiggle h-10 w-14 sm:h-14 sm:w-20" />
                  <span className="mt-3 block font-heading text-base leading-snug font-medium sm:mt-4 sm:text-xl">
                    “{g.pick.line}”
                  </span>
                  <span className={`mt-2 hidden text-sm leading-relaxed sm:block ${s.detail}`}>{g.pick.detail}</span>
                  <span className={`mt-auto block pt-3 text-xs sm:pt-4 font-semibold uppercase tracking-wider ${s.name}`}>
                    {g.name}
                  </span>

                  {isChosen && (
                    <span className="enter absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink shadow-lg">
                      ✓
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex min-h-12 items-center justify-center px-6 pb-5 text-sm sm:min-h-14 sm:pb-8" aria-live="polite">
          {chosen ? (
            <p className="enter flex items-center gap-2 font-medium text-brand">
              <span className="size-4 animate-spin rounded-full border-2 border-brand/25 border-t-brand" aria-hidden="true" />
              Tailoring your page…
            </p>
          ) : (
            <button
              type="button"
              onClick={dismiss}
              className="font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Skip, show me the general site
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}

/** Small client button that reopens the picker from anywhere on the page. */
export function OpenPickerButton({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_PICKER_EVENT))}>
      {children}
    </button>
  );
}
