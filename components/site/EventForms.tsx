"use client";

import { useActionState } from "react";
import { registerForEvent, subscribeToEvents, type FormState } from "@/app/actions";
import type { PlanPromptEvent } from "@/lib/events";
import { ROLES } from "@/lib/site";
import { Field, FormMessage, Honeypot, inputClass, PrivacyNote, RoleField, SubmitButton, TextField } from "./fields";

const initial: FormState = { ok: false };

function valueOf(state: FormState, name: string) {
  const value = state.values?.[name];
  return typeof value === "string" ? value : undefined;
}

/** An .ics file for "Add to calendar", built in the browser (times are IST). */
function calendarHref(event: PlanPromptEvent) {
  if (!event.start || !event.end) return undefined;
  const stamp = (local: string) => local.replace(/[-:]/g, "") + "00";
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//PlanPrompt//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.slug}@planprompt.ai`,
    `DTSTART;TZID=Asia/Kolkata:${stamp(event.start)}`,
    `DTEND;TZID=Asia/Kolkata:${stamp(event.end)}`,
    `SUMMARY:${event.title} (PlanPrompt)`,
    `LOCATION:${event.location}`,
    `DESCRIPTION:${event.summary}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

export function EventRegistration({ event }: { event: PlanPromptEvent }) {
  const [state, formAction, pending] = useActionState(registerForEvent.bind(null, event.slug), initial);

  if (state.ok) {
    const calendar = calendarHref(event);
    return (
      <div aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-wider text-success">You&apos;re registered</p>
        <h2 className="mt-2 font-heading text-2xl font-medium text-ink">See you there</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          The PlanPrompt team will send you the joining details before the event.
          {calendar && " Add it to your calendar now so it doesn't slip."}
        </p>
        {calendar && (
          <a
            href={calendar}
            download={`${event.slug}.ics`}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3.5 font-semibold text-white shadow-sm transition hover:brightness-110"
          >
            Add to calendar
          </a>
        )}
      </div>
    );
  }

  const v = (name: string) => valueOf(state, name);
  return (
    <form key={JSON.stringify(state.values ?? {})} action={formAction} className="relative">
      <p className="text-sm font-semibold uppercase tracking-wider text-(--tier-accent-ink)">Free to attend</p>
      <h2 className="mt-2 font-heading text-2xl font-medium text-ink">Register</h2>
      <p className="mt-1 text-sm text-ink-muted">
        {event.dateLabel} · {event.timeLabel}
      </p>
      <div className="mt-5 space-y-4">
        <TextField label="Full name" name="name" autoComplete="name" error={state.errors?.name} defaultValue={v("name")} />
        <TextField label="Email" name="email" type="email" autoComplete="email" error={state.errors?.email} defaultValue={v("email")} />
        <TextField label="Organisation" name="organisation" autoComplete="organization" error={state.errors?.organisation} defaultValue={v("organisation")} />
        <RoleField error={state.errors?.role} defaultValue={v("role")} />
        <TextField label="Phone" name="phone" type="tel" autoComplete="tel" optional defaultValue={v("phone")} />
        <Field label="A question for the speakers" name="question" optional>
          <textarea id="f-question" name="question" rows={3} defaultValue={v("question")} className={inputClass} />
        </Field>
        <Honeypot />
        <SubmitButton pending={pending}>{pending ? "Registering…" : "Register for this event"}</SubmitButton>
        <FormMessage message={state.message} />
        <PrivacyNote>We use your details to manage your registration and send you the joining details and reminders.</PrivacyNote>
      </div>
    </form>
  );
}

/** Short "tell me about future events" sign-up on the events hub. */
export function EventUpdates() {
  const [state, formAction, pending] = useActionState(subscribeToEvents, initial);

  if (state.ok) {
    return (
      <p aria-live="polite" className="rounded-xl bg-white/10 px-5 py-4 font-medium text-white">
        Thanks. We&apos;ll email you when new events are announced.
      </p>
    );
  }

  return (
    <form key={JSON.stringify(state.values ?? {})} action={formAction} className="relative grid gap-3 sm:grid-cols-[1.4fr_1fr_auto] sm:items-start">
      <div>
        <label htmlFor="u-email" className="sr-only">Email</label>
        <input
          id="u-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your work email"
          defaultValue={valueOf(state, "email")}
          className={`${inputClass} mt-0`}
        />
        {state.errors?.email && <p className="mt-1 text-sm text-red-200">{state.errors.email}</p>}
      </div>
      <div>
        <label htmlFor="u-role" className="sr-only">I am a / an</label>
        <select id="u-role" name="role" required defaultValue={valueOf(state, "role") ?? ""} className={`${inputClass} mt-0`}>
          <option value="" disabled>
            I am a / an…
          </option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        {state.errors?.role && <p className="mt-1 text-sm text-red-200">{state.errors.role}</p>}
      </div>
      <Honeypot />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-white px-6 py-2.5 font-semibold whitespace-nowrap text-brand-deep transition hover:bg-lavender disabled:opacity-70"
      >
        {pending ? "Saving…" : "Notify me"}
      </button>
      {state.message && <p className="text-sm text-red-200 sm:col-span-3">{state.message}</p>}
    </form>
  );
}
