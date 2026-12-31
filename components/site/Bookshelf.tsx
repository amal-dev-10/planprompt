"use client";

import Link from "next/link";
import { LogoMark } from "@/components/Brand";
import { useRef, useState } from "react";

export type ShelfBook = {
  slug: string;
  title: string;
  spineTitle?: string;
  kind: string;
  subtitle: string;
  audience: string;
  color: string;
};

const EASE = "ease-[cubic-bezier(.2,.8,.2,1)]";

/**
 * The research library as a shelf of books. Each paper is a spine; the chosen
 * one is pulled out to show its cover and a link to the paper. Click a spine,
 * or use the arrow keys (Home / End too) to browse.
 */
export function Bookshelf({ books }: { books: ShelfBook[] }) {
  const [active, setActive] = useState(0);
  const coverLinks = useRef<(HTMLAnchorElement | null)[]>([]);

  function choose(index: number, focus: boolean) {
    setActive(index);
    // Move focus onto the cover's link once it's rendered, so Enter opens the paper.
    if (focus) requestAnimationFrame(() => coverLinks.current[index]?.focus());
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const last = books.length - 1;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (active + 1) % books.length
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (active - 1 + books.length) % books.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    choose(next, true);
  }

  return (
    <div>
      <div className="overflow-x-auto pt-6 pb-2" data-reveal>
        <ul
          aria-label="Research library"
          onKeyDown={onKeyDown}
          className="mx-auto flex w-fit items-end gap-1.5 px-1 sm:gap-2"
        >
          {books.map((book, i) => {
            const isActive = i === active;
            return (
              <li
                key={book.slug}
                className={`relative h-[23rem] shrink-0 transition-[width] duration-400 sm:h-[25rem] ${EASE} ${
                  isActive ? "w-56 sm:w-80" : "w-11 sm:w-14"
                }`}
              >
                {/* Spine: what you see while the book is on the shelf */}
                <button
                  type="button"
                  onClick={() => choose(i, false)}
                  aria-label={`${book.title} (${book.kind})`}
                  aria-current={isActive ? "true" : undefined}
                  tabIndex={isActive ? -1 : 0}
                  inert={isActive}
                  className={`group absolute inset-0 flex flex-col items-center overflow-hidden rounded-[3px] px-1 py-4 text-white shadow-[inset_-6px_0_10px_-6px_rgba(0,0,0,.45),inset_4px_0_6px_-4px_rgba(255,255,255,.2)] outline-offset-4 transition duration-200 ${EASE} ${
                    isActive ? "pointer-events-none opacity-0" : "opacity-100 hover:-translate-y-0.5 hover:brightness-110 focus-visible:-translate-y-0.5"
                  }`}
                  style={{ backgroundColor: book.color }}
                >
                  <span aria-hidden="true" className="h-px w-3/4 bg-white/35" />
                  <span aria-hidden="true" className="mt-1 h-px w-3/4 bg-white/35" />
                  <span className="mt-4 text-[10px] font-semibold tracking-[0.25em] text-white/70 uppercase [writing-mode:vertical-rl]">
                    {book.kind}
                  </span>
                  <span className="mt-4 min-h-0 flex-1 overflow-hidden font-heading text-[15px] font-medium text-ellipsis whitespace-nowrap [writing-mode:vertical-rl] sm:text-base">
                    {book.spineTitle ?? book.title}
                  </span>
                  <LogoMark reversed className="mt-3 w-5 shrink-0" />
                </button>

                {/* Cover: shown once the book is pulled out */}
                <div
                  inert={!isActive}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex flex-col overflow-hidden rounded-r-md rounded-l-[3px] p-5 text-white shadow-2xl shadow-black/30 transition duration-400 sm:p-7 ${EASE} ${
                    isActive ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-2 opacity-0"
                  }`}
                  style={{ backgroundColor: book.color }}
                >
                  <p className="pl-2 text-[11px] font-semibold tracking-[0.25em] text-white/70 uppercase">{book.kind}</p>
                  <h3 className="mt-3 pl-2 font-heading text-xl leading-tight font-medium sm:text-[28px]">{book.title}</h3>
                  <p className="mt-3 line-clamp-3 pl-2 text-sm leading-relaxed text-white/80 sm:line-clamp-none">{book.subtitle}</p>
                  <div className="mt-auto pt-4 pl-2">
                    <p className="hidden text-xs text-white/70 sm:block">For {book.audience}</p>
                    <Link
                      ref={(el) => {
                        coverLinks.current[i] = el;
                      }}
                      href={`/research/${book.slug}`}
                      className="group/link inline-flex sm:mt-3 items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-sm outline-offset-4 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      Read &amp; download
                      <span aria-hidden="true" className="transition-transform group-hover/link:translate-x-1">→</span>
                    </Link>
                    <p aria-hidden="true" className="mt-5 text-[10px] font-semibold tracking-[0.35em] text-white/55 uppercase">
                      PlanPrompt
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        {/* The shelf the books stand on */}
        <div aria-hidden="true" className="mx-auto h-3 max-w-xl rounded-sm bg-heather" />
      </div>
      <p className="mt-6 text-center text-sm text-ink-muted">
        Pick a paper from the shelf. On a keyboard, use the arrow keys to browse.
      </p>
    </div>
  );
}
