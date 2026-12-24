"use client";

import { startTransition, useActionState, useRef, useState } from "react";
import { requestResearchCall, type FormState } from "@/app/actions";
import type { Availability } from "@/lib/researchCalls";
import { RESEARCH_CALL, RESEARCH_CALL_SCHEDULE } from "@/lib/site";
import { Field, FormMessage, Honeypot, inputClass, PrivacyNote, RoleField, SubmitButton, TextField } from "./fields";

const initial: FormState = { ok: false };
const STEP_ONE = ["name", "email", "organisation", "role"];

/** The next working days (Mon–Fri), starting tomorrow, as "Mon 4 Jan". Only called in the browser. */
function nextWorkingDays(count: number) {
  const days: string[] = [];
  const d = new Date();
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6) {
      days.push(d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }));
    }
  }
  return days;
}

const optionClass =
  "block rounded-lg px-2 py-2.5 text-center text-sm font-medium text-ink ring-1 ring-line transition peer-checked:bg-brand-deep peer-checked:text-white peer-checked:ring-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand hover:ring-brand/50";
const linkClass = "font-medium text-brand underline underline-offset-4";

/** Live times from the host's calendar. "off" means it isn't connected yet. */
type Live = { status: "loading" } | Availability;

async function fetchLive(): Promise<Live> {
  try {
    const res = await fetch("/research-call/slots", { cache: "no-store", signal: AbortSignal.timeout(20_000) });
    if (!res.ok) return { status: "error" };
    return (await res.json()) as Availability;
  } catch {
    return { status: "error" };
  }
}

/**
 * Book a research call in two short steps: who you are, then when.
 * Step two shows the free times on the host's Google Calendar and books one.
 * If the calendar isn't connected or can't be reached, visitors pick a
 * preferred day and time window instead, which the team confirms.
 * `from` records where the booking started (e.g. "home", "research-call-page").
 */
export function ResearchCallBooking({ from, compact }: { from: string; compact?: boolean }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [days, setDays] = useState<string[]>([]);
  const [live, setLive] = useState<Live>({ status: "loading" });
  // The visitor chose to send a preferred time rather than book a live one.
  const [preferRequest, setPreferRequest] = useState(false);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function loadTimes() {
    setLive({ status: "loading" });
    setSlot("");
    const next = await fetchLive();
    setLive(next);
    // Stay on the chosen day if it still has times.
    if (next.status === "ok") {
      setDate((d) => (next.days.some((x) => x.date === d) ? d : (next.days[0]?.date ?? "")));
    }
  }

  const [state, formAction, pending] = useActionState(async (prev: FormState, form: FormData) => {
    const next = await requestResearchCall(prev, form);
    // Errors on the details step send the visitor back to it.
    if (STEP_ONE.some((f) => next.errors?.[f])) setStep(1);
    if (next.problem === "taken") void loadTimes();
    return next;
  }, initial);
  const submitted = state.values;

  const requesting = live.status === "off" || preferRequest;

  function toTimeStep() {
    const form = formRef.current;
    if (!form) return;
    // Check the details fields before moving on; the browser shows its own messages.
    for (const name of STEP_ONE) {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
      if (el && !el.reportValidity()) return;
    }
    setDays(nextWorkingDays(8));
    setStep(2);
    setPreferRequest(false);
    void loadTimes();
  }

  if (state.ok) {
    if (state.booking) {
      return (
        <div role="status" className="py-2">
          <p className="text-sm font-semibold uppercase tracking-wider text-success">You&apos;re booked</p>
          <h3 className="mt-2 font-heading text-2xl font-medium text-ink">{state.booking.when}</h3>
          <p className="mt-2 leading-relaxed text-ink-muted">
            We&apos;ve sent a calendar invitation to{" "}
            <strong className="break-words text-ink">{String(submitted?.email)}</strong>
            {state.booking.meetLink ? ". It has the Google Meet link too." : ". We'll add the video link before the call."}
          </p>
          {state.booking.meetLink && (
            <div className="mt-5 rounded-xl bg-paper-soft p-5 ring-1 ring-line">
              <p className="text-sm font-medium text-ink-muted">Your link to join the call</p>
              <p className="mt-1 font-semibold break-all text-ink select-all">{state.booking.meetLink.replace("https://", "")}</p>
              <a
                href={state.booking.meetLink}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-brand-deep px-5 py-3 font-semibold text-white transition hover:brightness-110"
              >
                Join with Google Meet
              </a>
            </div>
          )}
        </div>
      );
    }
    return (
      <div aria-live="polite" className="py-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-success">Request received</p>
        <h3 className="mt-2 font-heading text-2xl font-medium text-ink">Thank you. We&apos;ll confirm your time.</h3>
        <p className="mt-2 leading-relaxed text-ink-muted">
          The PlanPrompt team will email you to confirm{" "}
          {typeof submitted?.day === "string" ? (
            <strong className="text-ink">
              {submitted.day}, {String(submitted.window)} IST
            </strong>
          ) : (
            "your call"
          )}{" "}
          and send a calendar invitation with the video link.
        </p>
      </div>
    );
  }

  const v = (name: string) => {
    const value = state.values?.[name];
    return typeof value === "string" ? value : undefined;
  };

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        // Not <form action>: React would reset the form after each reply, emptying
        // the hidden role field and silently blocking a second try.
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="relative"
    >
      <input type="hidden" name="from" value={from} />
      <input type="hidden" name="mode" value={requesting ? "request" : "calendar"} />
      <Honeypot />

      <p className="text-sm font-semibold uppercase tracking-wider text-(--tier-accent-ink)">
        Step {step} of 2 · {RESEARCH_CALL.duration}
      </p>

      {/* Step 1: kept in the form (hidden) on step 2 so its values are sent with the booking */}
      <div hidden={step !== 1}>
        <h3 className="mt-1 font-heading text-2xl font-medium text-ink">Tell us about you</h3>
        <div className={`mt-5 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
          <TextField label="Full name" name="name" autoComplete="name" error={state.errors?.name} defaultValue={v("name")} />
          <TextField label="Work email" name="email" type="email" autoComplete="email" error={state.errors?.email} defaultValue={v("email")} />
          <TextField label="Organisation / firm" name="organisation" autoComplete="organization" error={state.errors?.organisation} defaultValue={v("organisation")} />
          <RoleField error={state.errors?.role} defaultValue={v("role")} />
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={toTimeStep}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3.5 font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110"
          >
            Choose a time <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Step 2: a live time, or a preferred day and time window */}
      {step === 2 && (
        <div>
          <div className="mt-1 flex items-baseline justify-between gap-4">
            <h3 className="font-heading text-2xl font-medium text-ink">Pick a time that suits you</h3>
            <button type="button" onClick={() => setStep(1)} className="shrink-0 text-sm font-medium text-ink-muted hover:text-ink">
              ← Back
            </button>
          </div>

          {requesting ? (
            <>
              <fieldset className="mt-5" aria-describedby={state.errors?.day ? "f-day-error" : undefined}>
                <legend className="text-sm font-medium text-ink">Day</legend>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {days.map((d, i) => (
                    <label key={d} className="cursor-pointer">
                      <input type="radio" name="day" value={d} required defaultChecked={v("day") === d} autoFocus={i === 0} className="peer sr-only" />
                      <span className={optionClass}>{d}</span>
                    </label>
                  ))}
                </div>
                {state.errors?.day && <p id="f-day-error" className="mt-1 text-sm text-danger">{state.errors.day}</p>}
              </fieldset>

              <fieldset className="mt-5" aria-describedby={state.errors?.window ? "f-window-error" : undefined}>
                <legend className="text-sm font-medium text-ink">Time (IST)</legend>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {RESEARCH_CALL.windows.map((w) => (
                    <label key={w} className="cursor-pointer">
                      <input type="radio" name="window" value={w} required defaultChecked={v("window") === w} className="peer sr-only" />
                      <span className={optionClass}>{w}</span>
                    </label>
                  ))}
                </div>
                {state.errors?.window && <p id="f-window-error" className="mt-1 text-sm text-danger">{state.errors.window}</p>}
              </fieldset>
            </>
          ) : (
            <LiveTimes
              live={live}
              date={date}
              slot={slot}
              taken={state.problem === "taken" && !slot}
              error={state.errors?.start}
              onDate={(d) => {
                setDate(d);
                setSlot("");
              }}
              onSlot={setSlot}
              onRetry={loadTimes}
              onRequest={() => setPreferRequest(true)}
            />
          )}

          {(requesting || (live.status === "ok" && live.days.length > 0)) && (
            <>
              <div className="mt-5">
                <Field label="Anything you'd like to talk about?" name="note" optional>
                  <textarea id="f-note" name="note" rows={2} defaultValue={v("note")} className={inputClass} />
                </Field>
              </div>

              {state.problem === "calendar" && !requesting && (
                <p role="alert" className="mt-5 rounded-lg bg-paper-soft px-4 py-3 text-sm text-ink ring-1 ring-line">
                  We couldn&apos;t book that time just now. Please try again, or{" "}
                  <button type="button" onClick={() => setPreferRequest(true)} className={linkClass}>
                    send us a preferred time
                  </button>{" "}
                  and we&apos;ll confirm by email.
                </p>
              )}

              <div className="mt-6 space-y-3">
                <SubmitButton pending={pending}>
                  {requesting ? (pending ? "Sending…" : "Request this time") : pending ? "Booking…" : "Book this time"}
                </SubmitButton>
              </div>
            </>
          )}
        </div>
      )}

      <div className="mt-3 space-y-2">
        <FormMessage message={state.message} />
        <PrivacyNote>
          We use these details only to arrange your call and follow up on it.
        </PrivacyNote>
      </div>
    </form>
  );
}

/** The free days and times, plus what to show while they load or when there are none. */
function LiveTimes({
  live,
  date,
  slot,
  taken,
  error,
  onDate,
  onSlot,
  onRetry,
  onRequest,
}: {
  live: Live;
  date: string;
  slot: string;
  taken: boolean;
  error?: string;
  onDate: (date: string) => void;
  onSlot: (start: string) => void;
  onRetry: () => void;
  onRequest: () => void;
}) {
  const takenNote = taken && (
    <p role="alert" className="mt-4 rounded-lg bg-lavender px-4 py-3 text-sm font-medium text-ink">
      Sorry, that time was just taken. Please choose another.
    </p>
  );

  if (live.status === "loading") {
    return (
      <>
        {takenNote}
        <div role="status" className="mt-5">
          <p className="text-sm text-ink-muted">Finding free times…</p>
          <div aria-hidden="true" className="mt-3 grid grid-cols-2 gap-2 motion-safe:animate-pulse sm:grid-cols-4">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className="h-10 rounded-lg bg-lavender" />
            ))}
          </div>
        </div>
      </>
    );
  }

  if (live.status !== "ok" || live.days.length === 0) {
    const failed = live.status !== "ok";
    return (
      <>
        {takenNote}
        <div role="status" className="mt-5 rounded-xl bg-paper-soft p-5 ring-1 ring-line">
          <p className="font-semibold text-ink">
            {failed ? "We couldn't load the free times." : "We're fully booked for now."}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            {failed
              ? "Please try again, or tell us when suits you and we'll confirm by email."
              : "Tell us when suits you and we'll find a time and confirm by email."}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {failed && (
              <button type="button" onClick={onRetry} className={linkClass}>
                Try again
              </button>
            )}
            <button type="button" onClick={onRequest} className={linkClass}>
              Send a preferred time
            </button>
          </div>
        </div>
      </>
    );
  }

  const day = live.days.find((d) => d.date === date) ?? live.days[0];
  return (
    <>
      {takenNote}
      <input type="hidden" name="start" value={slot} />
      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-ink">Day</legend>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {live.days.map((d) => (
            <label key={d.date} className="cursor-pointer">
              <input
                type="radio"
                name="date"
                value={d.date}
                checked={d.date === day.date}
                onChange={() => onDate(d.date)}
                className="peer sr-only"
              />
              <span className={optionClass}>{d.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-5" aria-describedby={error ? "f-start-error" : undefined}>
        <legend className="text-sm font-medium text-ink">
          Time ({RESEARCH_CALL_SCHEDULE.timeZoneLabel}) · {RESEARCH_CALL_SCHEDULE.callMinutes} minutes
        </legend>
        <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {day.slots.map((s) => (
            <label key={s.start} className="cursor-pointer">
              <input
                type="radio"
                name="slot"
                value={s.start}
                required
                checked={slot === s.start}
                onChange={() => onSlot(s.start)}
                className="peer sr-only"
              />
              <span className={optionClass}>{s.label}</span>
            </label>
          ))}
        </div>
        {error && (
          <p id="f-start-error" className="mt-1 text-sm text-danger">
            {error}
          </p>
        )}
      </fieldset>
    </>
  );
}
