"use client";

import { useActionState, useRef, useState } from "react";
import { requestResearchCall, type FormState } from "@/app/actions";
import { RESEARCH_CALL, RESEARCH_CALL_BOOKING_URL } from "@/lib/site";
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

/** Calendly and Cal.com both accept name and email in the link, so the visitor isn't asked twice. */
function bookingLink(values: FormState["values"]) {
  const url = new URL(RESEARCH_CALL_BOOKING_URL);
  const name = values?.name;
  const email = values?.email;
  if (typeof name === "string") url.searchParams.set("name", name);
  if (typeof email === "string") url.searchParams.set("email", email);
  return url.toString();
}

/**
 * Book a research call in two short steps: who you are, then when.
 * Step two is the live calendar when RESEARCH_CALL_BOOKING_URL is set,
 * otherwise a preferred day and time window that the team confirms.
 * `from` records where the booking started (e.g. "home", "research-call-page").
 */
export function ResearchCallBooking({ from, compact }: { from: string; compact?: boolean }) {
  const liveCalendar = RESEARCH_CALL_BOOKING_URL !== "";
  const [state, formAction, pending] = useActionState(requestResearchCall, initial);
  const [step, setStep] = useState<1 | 2>(1);
  const [days, setDays] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);
  const submitted = state.values;

  // Errors on the details step send the visitor back to it.
  const detailsError = STEP_ONE.some((f) => state.errors?.[f]);
  const showStep = detailsError ? 1 : step;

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
  }

  if (state.ok) {
    if (liveCalendar) {
      return (
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-(--tier-accent-ink)">Step 2 of 2</p>
          <h3 className="mt-1 font-heading text-2xl font-medium text-ink">Choose a time</h3>
          <iframe
            title="Choose a time for your research call"
            src={bookingLink(submitted)}
            className="mt-4 h-[640px] w-full rounded-xl ring-1 ring-line"
          />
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
      key={JSON.stringify(state.values ?? {})}
      action={formAction}
      className="relative"
    >
      <input type="hidden" name="from" value={from} />
      <input type="hidden" name="mode" value={liveCalendar ? "calendar" : "request"} />
      <Honeypot />

      <p className="text-sm font-semibold uppercase tracking-wider text-(--tier-accent-ink)">
        Step {showStep} of 2 · {RESEARCH_CALL.duration}
      </p>

      {/* Step 1: kept in the form (hidden) on step 2 so its values are sent with the booking */}
      <div hidden={showStep !== 1}>
        <h3 className="mt-1 font-heading text-2xl font-medium text-ink">Tell us about you</h3>
        <div className={`mt-5 grid gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
          <TextField label="Full name" name="name" autoComplete="name" error={state.errors?.name} defaultValue={v("name")} />
          <TextField label="Work email" name="email" type="email" autoComplete="email" error={state.errors?.email} defaultValue={v("email")} />
          <TextField label="Organisation / firm" name="organisation" autoComplete="organization" error={state.errors?.organisation} defaultValue={v("organisation")} />
          <RoleField error={state.errors?.role} defaultValue={v("role")} />
        </div>
        <div className="mt-6">
          {liveCalendar ? (
            <SubmitButton pending={pending}>{pending ? "One moment…" : "Choose a time"}</SubmitButton>
          ) : (
            <button
              type="button"
              onClick={toTimeStep}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3.5 font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110"
            >
              Choose a time <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </div>

      {/* Step 2 (no booking link yet): preferred day and time window */}
      {!liveCalendar && showStep === 2 && (
        <div>
          <div className="mt-1 flex items-baseline justify-between gap-4">
            <h3 className="font-heading text-2xl font-medium text-ink">Pick a time that suits you</h3>
            <button type="button" onClick={() => setStep(1)} className="shrink-0 text-sm font-medium text-ink-muted hover:text-ink">
              ← Back
            </button>
          </div>

          <fieldset className="mt-5" aria-describedby={state.errors?.day ? "f-day-error" : undefined}>
            <legend className="text-sm font-medium text-ink">Day</legend>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {days.map((d, i) => (
                <label key={d} className="cursor-pointer">
                  <input type="radio" name="day" value={d} required defaultChecked={v("day") === d} autoFocus={i === 0} className="peer sr-only" />
                  <span className="block rounded-lg px-2 py-2.5 text-center text-sm font-medium text-ink ring-1 ring-line transition peer-checked:bg-brand-deep peer-checked:text-white peer-checked:ring-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand hover:ring-brand/50">
                    {d}
                  </span>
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
                  <span className="block rounded-lg px-2 py-2.5 text-center text-sm font-medium text-ink ring-1 ring-line transition peer-checked:bg-brand-deep peer-checked:text-white peer-checked:ring-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand hover:ring-brand/50">
                    {w}
                  </span>
                </label>
              ))}
            </div>
            {state.errors?.window && <p id="f-window-error" className="mt-1 text-sm text-danger">{state.errors.window}</p>}
          </fieldset>

          <div className="mt-5">
            <Field label="Anything you'd like to talk about?" name="note" optional>
              <textarea id="f-note" name="note" rows={2} defaultValue={v("note")} className={inputClass} />
            </Field>
          </div>

          <div className="mt-6 space-y-3">
            <SubmitButton pending={pending}>{pending ? "Sending…" : "Request this time"}</SubmitButton>
          </div>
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
