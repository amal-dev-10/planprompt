"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendEnquiry, type FormState } from "@/app/actions";
import { PRODUCTS } from "@/lib/site";
import { Field, FormMessage, Honeypot, inputClass, PrivacyNote, RoleField, SelectField, SubmitButton, TextField } from "./fields";

const initial: FormState = { ok: false };
const TEAM_SIZES = ["Just me", "2–5 professionals", "6–20 professionals", "21–100 professionals", "100+ professionals"] as const;
const CLIENT_COUNTS = ["Under 100", "100–500", "500–2,000", "2,000+"] as const;

/** "Talk to our team": which assessments, a few practice details, and how to reach them. */
export function EnquiryForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initial);
  const doneRef = useRef<HTMLDivElement>(null);

  // The form is long; once it's replaced by the thank-you, bring that into view.
  useEffect(() => {
    if (state.ok) doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [state.ok]);

  if (state.ok) {
    return (
      <div ref={doneRef} aria-live="polite" className="py-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-success">Request received</p>
        <h3 className="mt-2 font-heading text-2xl font-medium text-ink">Thank you. We&apos;ll be in touch.</h3>
        <p className="mt-2 leading-relaxed text-ink-muted">
          Someone from the PlanPrompt team will contact you to understand your practice and share a plan that fits.
          In the meantime, the research and upcoming events below are a good place to start.
        </p>
      </div>
    );
  }

  const v = (name: string) => {
    const value = state.values?.[name];
    return typeof value === "string" ? value : undefined;
  };
  const chosen = new Set(([] as string[]).concat(state.values?.products ?? []));

  return (
    <form key={JSON.stringify(state.values ?? {})} action={formAction} className="relative space-y-6">
      <fieldset aria-describedby={state.errors?.products ? "f-products-error" : undefined}>
        <legend className="text-sm font-medium text-ink">Which assessments are you interested in?</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {PRODUCTS.map((p) => (
            <label
              key={p.id}
              className="group relative flex cursor-pointer flex-col rounded-xl bg-white p-4 ring-1 ring-line transition hover:ring-brand/40 has-checked:bg-lavender has-checked:ring-2 has-checked:ring-brand"
            >
              <input
                type="checkbox"
                name="products"
                value={p.id}
                defaultChecked={chosen.has(p.id)}
                className="absolute top-4 right-4 size-4 accent-brand"
              />
              <span className="pr-6 font-semibold text-ink">{p.name}</span>
              <span className="mt-1 text-sm leading-snug text-ink-muted">{p.line}</span>
            </label>
          ))}
        </div>
        {state.errors?.products && (
          <p id="f-products-error" className="mt-1 text-sm text-danger">
            {state.errors.products}
          </p>
        )}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <RoleField error={state.errors?.role} defaultValue={v("role")} />
        <TextField label="Organisation" name="organisation" autoComplete="organization" error={state.errors?.organisation} defaultValue={v("organisation")} />
        <SelectField label="Team size" name="advisers" options={TEAM_SIZES} error={state.errors?.advisers} defaultValue={v("advisers")} />
        <Field label="Approximate number of clients" name="clients" optional>
          <select id="f-clients" name="clients" defaultValue={v("clients") ?? ""} className={inputClass}>
            <option value="">Prefer not to say</option>
            {CLIENT_COUNTS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <TextField label="Full name" name="name" autoComplete="name" error={state.errors?.name} defaultValue={v("name")} />
        <TextField label="Work email" name="email" type="email" autoComplete="email" error={state.errors?.email} defaultValue={v("email")} />
        <TextField label="Phone" name="phone" type="tel" autoComplete="tel" optional defaultValue={v("phone")} />
      </div>
      <Field label="Anything we should know?" name="message" optional>
        <textarea id="f-message" name="message" rows={3} defaultValue={v("message")} className={inputClass} placeholder="e.g. how you onboard clients today, or what you'd like to see" />
      </Field>

      <Honeypot />
      <div className="space-y-3">
        <SubmitButton pending={pending}>{pending ? "Sending…" : "Request a tailored plan"}</SubmitButton>
        <FormMessage message={state.message} />
        <PrivacyNote>
          We use these details only to respond to your request and share relevant PlanPrompt information. We never sell
          your data.
        </PrivacyNote>
      </div>
    </form>
  );
}
