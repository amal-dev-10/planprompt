"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RESEARCH_CALL } from "@/lib/site";
import { ResearchCallBooking } from "./ResearchCallBooking";

const OPEN_EVENT = "pp:open-research-call";

/**
 * The research-call pop-up. It never opens on its own: only when a visitor
 * clicks an <OpenResearchCall> button. Mounted once per page.
 */
export function ResearchCallDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [from, setFrom] = useState("popup");
  // A fresh form each time it opens, so a finished booking doesn't linger.
  const [openCount, setOpenCount] = useState(0);

  const open = useCallback((e: Event) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setFrom((e as CustomEvent<string>).detail ?? "popup");
    setOpenCount((n) => n + 1);
    dialog.showModal();
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, [open]);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="research-call-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="quiz-dialog m-0 mt-auto max-h-[94dvh] w-full max-w-none bg-transparent p-0 backdrop:bg-[#140d2e]/65 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-xl"
    >
      <div key={openCount} className="quiz-pop relative overflow-hidden rounded-t-3xl bg-white text-ink shadow-2xl sm:rounded-3xl">
        <div className="bg-brand-deep px-6 pt-6 pb-5 text-white sm:px-8">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Research conversation</p>
          <h2 id="research-call-title" className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
            Book a research call
          </h2>
          <p className="mt-1.5 text-sm text-[#cbc4e8]">
            A {RESEARCH_CALL.duration.replace("minutes", "minute")} conversation for MFDs and RIAs. Not a sales call.{" "}
            <a href="/research-call" className="font-medium text-white underline underline-offset-4">
              What we&apos;ll discuss
            </a>
          </p>
        </div>
        <div className="px-6 py-6 sm:px-8">{openCount > 0 && <ResearchCallBooking from={from} compact />}</div>
      </div>
    </dialog>
  );
}

/** Any button that opens the research-call pop-up. `from` records where the visitor clicked. */
export function OpenResearchCall({
  from,
  className = "",
  children,
}: {
  from: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: from }))}
    >
      {children}
    </button>
  );
}
