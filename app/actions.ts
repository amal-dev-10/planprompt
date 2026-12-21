"use server";

import { cookies } from "next/headers";
import { getEvent } from "@/lib/events";
import { recordLead } from "@/lib/leads";
import { getPaper, READER_COOKIE } from "@/lib/research";
import { isProductId, isRole } from "@/lib/site";

export type FormState = {
  ok: boolean;
  /** Field name -> message */
  errors?: Record<string, string>;
  message?: string;
  /** What the visitor typed, sent back on errors so the form can be refilled */
  values?: Record<string, string | string[]>;
};

/** Text fields to refill after an error (never the hidden spam field). */
function echo(form: FormData): Record<string, string | string[]> {
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of form) {
    if (key === "website" || key.startsWith("$") || typeof value !== "string") continue;
    const prev = values[key];
    values[key] = prev === undefined ? value : ([] as string[]).concat(prev, value);
  }
  return values;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ONE_YEAR = 60 * 60 * 24 * 365;

function text(form: FormData, name: string, max = 200): string {
  const v = form.get(name);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Name, email, organisation and role: the fields every lead form asks for. */
function readContact(form: FormData, { organisationRequired = true } = {}) {
  const contact = {
    name: text(form, "name", 120),
    email: text(form, "email", 200).toLowerCase(),
    organisation: text(form, "organisation", 160),
    role: text(form, "role", 40),
  };
  const errors: Record<string, string> = {};
  if (!contact.name) errors.name = "Please enter your name.";
  if (!EMAIL.test(contact.email)) errors.email = "Please enter a valid email address.";
  if (organisationRequired && !contact.organisation) errors.organisation = "Please enter your organisation.";
  if (!isRole(contact.role)) errors.role = "Please choose the option that best describes you.";
  return { contact, errors };
}

/** Bots fill every field, including the hidden "website" one people never see. */
function isBot(form: FormData) {
  return text(form, "website") !== "";
}

const FAILED: FormState = { ok: false, message: "Something went wrong. Please try again in a moment." };

export async function requestDownload(slug: string, _prev: FormState, form: FormData): Promise<FormState> {
  const paper = getPaper(slug);
  if (!paper) return { ok: false, message: "This paper is no longer available." };
  if (isBot(form)) return { ok: true };

  const { contact, errors } = readContact(form);
  if (Object.keys(errors).length) return { ok: false, errors, values: echo(form) };

  try {
    await recordLead({ source: "research-download", ref: slug, ...contact });
  } catch (err) {
    console.error(err);
    return FAILED;
  }

  // Remember the reader, so their next download skips the form.
  (await cookies()).set(READER_COOKIE, "1", { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
  return { ok: true };
}

export async function registerForEvent(slug: string, _prev: FormState, form: FormData): Promise<FormState> {
  const event = getEvent(slug);
  if (!event || event.status !== "upcoming") return { ok: false, message: "Registration for this event is closed." };
  if (isBot(form)) return { ok: true };

  const { contact, errors } = readContact(form);
  if (Object.keys(errors).length) return { ok: false, errors, values: echo(form) };

  try {
    await recordLead({
      source: "event-registration",
      ref: slug,
      ...contact,
      details: { phone: text(form, "phone", 30), question: text(form, "question", 1000) },
    });
  } catch (err) {
    console.error(err);
    return FAILED;
  }
  return { ok: true };
}

export async function subscribeToEvents(_prev: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { ok: true };
  const email = text(form, "email").toLowerCase();
  const role = text(form, "role", 40);
  const errors: Record<string, string> = {};
  if (!EMAIL.test(email)) errors.email = "Please enter a valid email address.";
  if (!isRole(role)) errors.role = "Please choose one.";
  if (Object.keys(errors).length) return { ok: false, errors, values: echo(form) };

  try {
    await recordLead({ source: "event-updates", ref: "events", email, role });
  } catch (err) {
    console.error(err);
    return FAILED;
  }
  return { ok: true };
}

export async function sendEnquiry(_prev: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { ok: true };

  const { contact, errors } = readContact(form);
  const products = form.getAll("products").filter(isProductId);
  if (products.length === 0) errors.products = "Choose at least one assessment.";
  const advisers = text(form, "advisers", 20);
  if (!advisers) errors.advisers = "Please choose your team size.";
  if (Object.keys(errors).length) return { ok: false, errors, values: echo(form) };

  try {
    await recordLead({
      source: "enquiry",
      ref: "get-started",
      ...contact,
      details: {
        products,
        advisers,
        clients: text(form, "clients", 20),
        phone: text(form, "phone", 30),
        message: text(form, "message", 2000),
      },
    });
  } catch (err) {
    console.error(err);
    return FAILED;
  }
  return { ok: true };
}

/**
 * Research call request. With a booking link configured, this records who is
 * booking before the calendar is shown; without one, it also carries the
 * preferred day and time window for the team to confirm.
 */
export async function requestResearchCall(_prev: FormState, form: FormData): Promise<FormState> {
  if (isBot(form)) return { ok: true };

  const { contact, errors } = readContact(form);
  const day = text(form, "day", 40);
  const timeWindow = text(form, "window", 40);
  if (text(form, "mode") === "request") {
    if (!day) errors.day = "Please choose a day.";
    if (!timeWindow) errors.window = "Please choose a time.";
  }
  if (Object.keys(errors).length) return { ok: false, errors, values: echo(form) };

  try {
    await recordLead({
      source: "research-call",
      ref: text(form, "from", 60) || "research-call",
      ...contact,
      details: { day, window: timeWindow, phone: text(form, "phone", 30), note: text(form, "note", 1000) },
    });
  } catch (err) {
    console.error(err);
    return FAILED;
  }
  // Sent back so the confirmation can name the time and the calendar can be prefilled.
  return { ok: true, values: echo(form) };
}
