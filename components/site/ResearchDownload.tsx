"use client";

import { useActionState, useEffect, useSyncExternalStore } from "react";
import { requestDownload, type FormState } from "@/app/actions";
import { READER_COOKIE } from "@/lib/research";
import { FormMessage, Honeypot, PrivacyNote, RoleField, SubmitButton, TextField } from "./fields";

const initial: FormState = { ok: false };

/** Whether this browser has filled in the download form before (cookie set by the server action). */
function useIsReader() {
  return useSyncExternalStore(
    () => () => {},
    () => document.cookie.split("; ").includes(`${READER_COOKIE}=1`),
    () => false,
  );
}

/**
 * The gate in front of a research PDF. New visitors fill in name, email,
 * organisation and role; returning readers get the download straight away.
 */
export function ResearchDownload({ slug, title }: { slug: string; title: string }) {
  const [state, formAction, pending] = useActionState(requestDownload.bind(null, slug), initial);
  const isReader = useIsReader();
  const href = `/research/${slug}/download`;

  // Start the download as soon as the form is accepted.
  useEffect(() => {
    // A file download from a route handler, not a page, so the router can't handle it.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    if (state.ok) window.location.assign(href);
  }, [state.ok, href]);

  if (state.ok || isReader) {
    return (
      <div aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-wider text-(--tier-accent-ink)">
          {state.ok ? "Thank you" : "Welcome back"}
        </p>
        <h2 className="mt-2 font-heading text-2xl font-medium text-ink">
          {state.ok ? "Your download is starting" : "Download the full paper"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {state.ok
            ? "If it doesn't start in a few seconds, use the button below."
            : `You've already shared your details with us, so ${title} is ready to download.`}
        </p>
        <a
          href={href}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3.5 font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110"
        >
          Download PDF <span aria-hidden="true">↓</span>
        </a>
      </div>
    );
  }

  const v = (name: string) => {
    const value = state.values?.[name];
    return typeof value === "string" ? value : undefined;
  };

  return (
    <form key={JSON.stringify(state.values ?? {})} action={formAction} className="relative">
      <p className="text-sm font-semibold uppercase tracking-wider text-(--tier-accent-ink)">Free download</p>
      <h2 className="mt-2 font-heading text-2xl font-medium text-ink">Get the full paper</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Tell us a little about yourself and the PDF downloads straight away.
      </p>
      <div className="mt-5 space-y-4">
        <TextField label="Full name" name="name" autoComplete="name" error={state.errors?.name} defaultValue={v("name")} />
        <TextField label="Email" name="email" type="email" autoComplete="email" error={state.errors?.email} defaultValue={v("email")} />
        <TextField label="Organisation" name="organisation" autoComplete="organization" error={state.errors?.organisation} defaultValue={v("organisation")} />
        <RoleField error={state.errors?.role} defaultValue={v("role")} />
        <Honeypot />
        <SubmitButton pending={pending}>{pending ? "Preparing your download…" : "Download the paper"}</SubmitButton>
        <FormMessage message={state.message} />
        <PrivacyNote>
          We use your details to send you this paper and occasional PlanPrompt research and event updates. You can
          unsubscribe at any time. We never sell your data.
        </PrivacyNote>
      </div>
    </form>
  );
}
