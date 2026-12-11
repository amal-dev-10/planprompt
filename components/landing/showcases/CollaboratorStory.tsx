"use client";

import { useEffect, useRef, useState } from "react";
import { COLLAB_ALIGNMENT, COLLAB_CHAT } from "@/lib/showcase";
import { usePrefersReducedMotion } from "../motion";

const PEOPLE = {
  adviser: { name: "You", initial: "Y", bg: "bg-(--tier-accent)", fg: "text-white" },
  meera: { name: "Meera", initial: "M", bg: "bg-[#f6d6b8]", fg: "text-ink" },
  arjun: { name: "Arjun", initial: "A", bg: "bg-[#c9e4dc]", fg: "text-ink" },
} as const;

const MESSAGE_MS = 1500;

/** A first meeting that plays out message by message, then the family's shared priorities. */
export function CollaboratorStory() {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = reduced ? COLLAB_CHAT.length : shown;
  const finished = count >= COLLAB_CHAT.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started || reduced || shown >= COLLAB_CHAT.length) return;
    const id = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 400 : MESSAGE_MS);
    return () => clearTimeout(id);
  }, [started, reduced, shown]);

  const typing = started && !finished ? COLLAB_CHAT[count]?.from : null;

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      {/* Conversation */}
      <div className="rounded-3xl bg-white p-5 ring-1 ring-line sm:p-7">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex -space-x-2">
            {(["adviser", "meera", "arjun"] as const).map((p) => (
              <Avatar key={p} who={p} />
            ))}
          </div>
          <p className="text-sm text-ink-muted">First meeting · Kochi</p>
        </div>
        <ul className="mt-5 min-h-72 space-y-3" aria-live="polite">
          {COLLAB_CHAT.slice(0, count).map((m, i) => {
            const mine = m.from === "adviser";
            return (
              <li key={i} className={`enter flex items-end gap-2 ${mine ? "flex-row-reverse" : ""}`}>
                <Avatar who={m.from} small />
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    mine ? "rounded-br-md bg-(--tier-accent) text-white" : "rounded-bl-md bg-paper-soft text-ink ring-1 ring-line"
                  }`}
                >
                  {!mine && <p className="mb-0.5 text-xs font-semibold text-ink-muted">{PEOPLE[m.from].name}</p>}
                  {m.text}
                </div>
              </li>
            );
          })}
          {typing && (
            <li className={`flex items-end gap-2 ${typing === "adviser" ? "flex-row-reverse" : ""}`} aria-hidden="true">
              <Avatar who={typing} small />
              <span className="flex gap-1 rounded-2xl bg-paper-soft px-4 py-3 ring-1 ring-line">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-1.5 animate-bounce rounded-full bg-ink-muted/60" style={{ animationDelay: `${d * 120}ms` }} />
                ))}
              </span>
            </li>
          )}
        </ul>
        {finished && !reduced && (
          <button
            type="button"
            onClick={() => setShown(0)}
            className="mt-4 text-sm font-medium text-(--tier-accent-ink) underline-offset-4 hover:underline"
          >
            ↺ Replay
          </button>
        )}
      </div>

      {/* Family alignment */}
      <div className="rounded-3xl bg-white p-5 ring-1 ring-line sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Family alignment</p>
        <p className="mt-1 text-lg font-semibold">What Meera and Arjun both want</p>
        <div className="mt-5 grid grid-cols-[1fr_1.4fr_1fr] items-stretch gap-2 text-center">
          <Column title="Meera" items={COLLAB_ALIGNMENT.meera} who="meera" />
          <div
            className={`rounded-2xl bg-(--tier-accent) p-3 text-white shadow-lg shadow-(--tier-accent)/25 transition-all duration-700 ${
              finished ? "scale-100 opacity-100" : "scale-95 opacity-60"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">Shared</p>
            <ul className="mt-2 space-y-1.5 text-sm font-medium">
              {COLLAB_ALIGNMENT.shared.map((s) => (
                <li key={s} className="rounded-lg bg-white/15 px-2 py-1.5">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <Column title="Arjun" items={COLLAB_ALIGNMENT.arjun} who="arjun" />
        </div>
        <p className="mt-5 rounded-xl bg-(--tier-tint) p-4 text-sm leading-relaxed">
          <span className="font-semibold text-(--tier-accent-ink)">Start here: </span>
          plan around the three shared goals, then talk through the one each partner holds alone.
        </p>
        <p className="mt-3 text-xs text-ink-muted">Illustrative family. Not real clients.</p>
      </div>
    </div>
  );
}

function Avatar({ who, small = false }: { who: keyof typeof PEOPLE; small?: boolean }) {
  const p = PEOPLE[who];
  return (
    <span
      title={p.name}
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-white ${p.bg} ${p.fg} ${
        small ? "size-7 text-xs" : "size-9 text-sm"
      }`}
    >
      {p.initial}
    </span>
  );
}

function Column({ title, items, who }: { title: string; items: string[]; who: "meera" | "arjun" }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-paper-soft p-3 ring-1 ring-line">
      <Avatar who={who} />
      <p className="mt-1.5 text-xs font-semibold">{title} only</p>
      <ul className="mt-2 space-y-1.5 text-xs text-ink-muted">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
