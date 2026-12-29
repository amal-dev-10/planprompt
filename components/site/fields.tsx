"use client";

import { ROLES } from "@/lib/site";

/** Building blocks shared by every lead form, so they look and behave the same. */

export const inputClass =
  "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink shadow-xs outline-none transition placeholder:text-ink-muted/60 focus:border-brand focus:ring-2 focus:ring-brand/20 aria-invalid:border-danger";

export function Field({
  label,
  name,
  error,
  optional,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`f-${name}`} className="text-sm font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-ink-muted"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`f-${name}-error`} className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  name,
  type = "text",
  autoComplete,
  error,
  optional,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  optional?: boolean;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <Field label={label} name={name} error={error} optional={optional}>
      <input
        id={`f-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={!optional}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `f-${name}-error` : undefined}
        className={inputClass}
      />
    </Field>
  );
}

export function SelectField({
  label,
  name,
  options,
  error,
  placeholder = "Choose one",
  defaultValue,
}: {
  label: string;
  name: string;
  options: readonly string[];
  error?: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <Field label={label} name={name} error={error}>
      <select
        id={`f-${name}`}
        name={name}
        required
        defaultValue={defaultValue ?? ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `f-${name}-error` : undefined}
        className={inputClass}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function RoleField({ error, defaultValue }: { error?: string; defaultValue?: string }) {
  return <SelectField label="I am a / an" name="role" options={ROLES} error={error} defaultValue={defaultValue} />;
}

/** Hidden from people; bots fill it in and their submission is dropped. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-deep px-6 py-3.5 font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:brightness-110 disabled:translate-y-0 disabled:opacity-70"
    >
      {pending && (
        <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
      )}
      {children}
    </button>
  );
}

export function FormMessage({ message }: { message?: string }) {
  return (
    <p aria-live="polite" className="min-h-5 text-sm text-danger">
      {message}
    </p>
  );
}

export function PrivacyNote({ children }: { children: React.ReactNode }) {
  return <p className="text-xs leading-relaxed text-ink-muted">{children}</p>;
}
