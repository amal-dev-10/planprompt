"use client";

import { useState } from "react";
import { ADVENTURER_CLIENTS, ADVENTURER_IDEAS, READINESS, type Readiness } from "@/lib/showcase";
import { CountUp } from "../motion";

const COLUMNS: Readiness[] = ["ready", "frame", "not-now"];

/** Bold headline figures, then "pick an idea, see who's ready". */
export function AdventurerMatch() {
  const [ideaIndex, setIdeaIndex] = useState(0);
  const idea = ADVENTURER_IDEAS[ideaIndex];

  return (
    <div>
      {/* Headline figures: product facts, not results */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5">
        {[
          { value: 7, suffix: " min", label: "for a client to finish" },
          { value: 16, suffix: "", label: "financial archetypes" },
          { value: 4, suffix: "", label: "behavioural dimensions" },
        ].map((f, i) => (
          <div
            key={f.label}
            data-reveal="scale"
            style={{ "--d": i * 2 } as React.CSSProperties}
            className="rounded-2xl bg-brand-deep p-4 text-white sm:p-6"
          >
            <p className="text-4xl font-semibold tracking-tight sm:text-6xl">
              <CountUp value={f.value} suffix={f.suffix} duration={1100} />
            </p>
            <p className="mt-1 text-xs text-[#cbc4e8] sm:text-sm">{f.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-3xl bg-white p-5 ring-1 ring-line sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold">Pick an idea</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Investment idea">
            {ADVENTURER_IDEAS.map((it, i) => (
              <button
                key={it.idea}
                type="button"
                role="radio"
                aria-checked={i === ideaIndex}
                onClick={() => setIdeaIndex(i)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                  i === ideaIndex
                    ? "bg-(--tier-accent) text-white shadow-lg shadow-(--tier-accent)/25"
                    : "bg-paper-soft text-ink-muted ring-1 ring-line hover:-translate-y-0.5 hover:text-ink"
                }`}
              >
                {it.idea}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3" aria-live="polite">
          {COLUMNS.map((col) => {
            const meta = READINESS[col];
            const clients = idea.verdicts
              .map((v, i) => ({ ...v, client: ADVENTURER_CLIENTS[i] }))
              .filter((v) => v.readiness === col);
            return (
              <section key={col} className="rounded-2xl bg-paper-soft p-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <span
                    aria-hidden="true"
                    className="flex size-5 items-center justify-center rounded-full text-[11px] font-bold"
                    style={{ background: meta.color, color: col === "frame" ? "#0b0b0b" : "#fff" }}
                  >
                    {meta.icon}
                  </span>
                  {meta.label}
                  <span className="ml-auto tabular-nums text-ink-muted">{clients.length}</span>
                </h3>
                <ul className="mt-3 space-y-2">
                  {clients.map((c, i) => (
                    <li
                      // Re-keyed per idea so the cards animate in on every switch
                      key={`${ideaIndex}-${c.client}`}
                      className="enter rounded-xl bg-white p-3 shadow-sm ring-1 ring-line"
                      style={{ "--i": i } as React.CSSProperties}
                    >
                      <p className="text-sm font-semibold">{c.client}</p>
                      <p className="text-xs text-ink-muted">{c.why}</p>
                    </li>
                  ))}
                  {clients.length === 0 && <li className="text-xs text-ink-muted">No one here for this idea.</li>}
                </ul>
              </section>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-ink-muted">Illustrative clients and ideas. Not investment recommendations.</p>
      </div>
    </div>
  );
}
