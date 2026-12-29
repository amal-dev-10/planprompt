import "server-only";
import { createHash, randomUUID } from "node:crypto";
import type { Interval } from "./researchCallSlots";

/**
 * The only file that talks to Google Calendar. It signs in as the account that
 * hosts the calls, using a refresh token from `npm run calendar:connect`.
 * Setup steps: docs/google-calendar-setup.md
 */

const DEV = process.env.NODE_ENV !== "production";
// For local testing only: point at scripts/fake-google-calendar.mjs instead of Google.
const FAKE = DEV ? process.env.GOOGLE_CALENDAR_FAKE_URL : undefined;
const TOKEN_URL = FAKE ? `${FAKE}/token` : "https://oauth2.googleapis.com/token";
const API_URL = FAKE ? `${FAKE}/calendar/v3` : "https://www.googleapis.com/calendar/v3";
const TIMEOUT_MS = 8000;

class GoogleError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

function credentials() {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN } = process.env;
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REFRESH_TOKEN) return null;
  return { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET, refreshToken: GOOGLE_REFRESH_TOKEN };
}

export function calendarConfigured(): boolean {
  return credentials() !== null;
}

const calendarId = () => process.env.GOOGLE_CALENDAR_ID || "primary";

let cachedToken: { value: string; refreshToken: string; expires: number } | undefined;

async function accessToken(): Promise<string> {
  const creds = credentials();
  if (!creds) throw new Error("Google Calendar is not configured");
  if (cachedToken && cachedToken.refreshToken === creds.refreshToken && cachedToken.expires > Date.now()) {
    return cachedToken.value;
  }
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: new URLSearchParams({
      client_id: creds.clientId,
      client_secret: creds.clientSecret,
      refresh_token: creds.refreshToken,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) {
    const { error } = (await res.json().catch(() => ({}))) as { error?: string };
    const hint = error === "invalid_grant" ? " The approval has expired or was removed: run `npm run calendar:connect` again." : "";
    throw new GoogleError(res.status, `Google sign-in failed (${error ?? res.status}).${hint}`);
  }
  const data = (await res.json()) as { access_token: string; expires_in: number };
  // Renew a minute early so a token never runs out mid-request.
  cachedToken = {
    value: data.access_token,
    refreshToken: creds.refreshToken,
    expires: Date.now() + (data.expires_in - 60) * 1000,
  };
  return data.access_token;
}

async function api<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(API_URL + path, {
    method: body ? "POST" : "GET",
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { authorization: `Bearer ${await accessToken()}`, "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    if (res.status === 401) cachedToken = undefined;
    const detail = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
    throw new GoogleError(res.status, `Google Calendar ${res.status}: ${detail.error?.message ?? "no details"}`);
  }
  return res.json() as Promise<T>;
}

/** When the host is busy between two instants. Throws rather than guess if Google can't say. */
export async function busyTimes(from: number, to: number): Promise<Interval[]> {
  const data = await api<{
    calendars?: Record<string, { errors?: { reason: string }[]; busy?: { start: string; end: string }[] }>;
  }>("/freeBusy", {
    timeMin: new Date(from).toISOString(),
    timeMax: new Date(to).toISOString(),
    items: [{ id: calendarId() }],
  });
  const calendar = Object.values(data.calendars ?? {})[0];
  if (!calendar?.busy || calendar.errors?.length) {
    throw new Error(`Google Calendar can't read this calendar: ${calendar?.errors?.[0]?.reason ?? "no data"}`);
  }
  return calendar.busy.map((b) => ({ start: Date.parse(b.start), end: Date.parse(b.end) }));
}

type CalendarEvent = {
  id: string;
  status?: string;
  start?: { dateTime?: string };
  hangoutLink?: string;
  conferenceData?: { createRequest?: { status?: { statusCode?: "pending" | "success" | "failure" } } };
  extendedProperties?: { private?: Record<string, string> };
};

export type NewCall = {
  slot: Interval;
  timeZone: string;
  summary: string;
  /** Google shows this as HTML; the caller escapes it */
  description: string;
  attendee: { email: string; displayName: string };
};

/**
 * Every booking for a slot uses the same event id, and Google refuses a second
 * event with an id it already has. That is what stops two people who press
 * "Book" at the same moment from both getting the slot. `turn` moves on when an
 * earlier booking for the slot was cancelled or moved, because its id stays taken.
 */
const eventId = (slot: Interval, turn: number) =>
  createHash("sha256").update(`research-call:${slot.start}:${turn}`).digest("hex");

const eventPath = (id: string) => `/calendars/${encodeURIComponent(calendarId())}/events/${id}`;

/**
 * Google can create the Meet link a moment after the event, so wait briefly for it.
 * The call is already booked by now: never fail here, just go without the link.
 */
async function meetLinkOf(event: CalendarEvent): Promise<string | undefined> {
  for (let tries = 0; tries < 5; tries++) {
    if (event.hangoutLink) return event.hangoutLink;
    if (event.conferenceData?.createRequest?.status?.statusCode !== "pending") break;
    await new Promise((resolve) => setTimeout(resolve, 600));
    try {
      event = await api<CalendarEvent>(eventPath(event.id));
    } catch (err) {
      console.warn("[calendar] Couldn't check for the Meet link:", err);
      break;
    }
  }
  return event.hangoutLink;
}

/** Adds the call to the calendar and emails the invitation. Returns "taken" if someone else got there first. */
export async function createCall(call: NewCall): Promise<"taken" | { meetLink?: string }> {
  const attempt = randomUUID();
  const event = {
    summary: call.summary,
    description: call.description,
    start: { dateTime: new Date(call.slot.start).toISOString(), timeZone: call.timeZone },
    end: { dateTime: new Date(call.slot.end).toISOString(), timeZone: call.timeZone },
    attendees: [call.attendee],
    guestsCanInviteOthers: false,
    extendedProperties: { private: { attempt } },
    conferenceData: { createRequest: { requestId: attempt, conferenceSolutionKey: { type: "hangoutsMeet" } } },
  };

  let withMeet = true;
  for (let turn = 0; turn < 20; ) {
    const id = eventId(call.slot, turn);
    try {
      const created = await api<CalendarEvent>(
        `/calendars/${encodeURIComponent(calendarId())}/events?sendUpdates=all&conferenceDataVersion=${withMeet ? 1 : 0}`,
        { ...event, id, conferenceData: withMeet ? event.conferenceData : undefined },
      );
      return { meetLink: await meetLinkOf(created) };
    } catch (err) {
      const status = err instanceof GoogleError ? err.status : 0;
      if (status === 400 && withMeet) {
        // Some accounts can't create Meet links. Book the call without one.
        console.warn("[calendar] Booking without a Meet link:", err);
        withMeet = false;
        continue;
      }
      if (status !== 409 && status !== 0 && status < 500) throw err;

      const existing = await api<CalendarEvent>(eventPath(id)).catch((e) => {
        if (e instanceof GoogleError && (e.status === 404 || e.status === 410)) return null;
        throw e;
      });
      // The reply got lost but the booking went through.
      if (existing?.extendedProperties?.private?.attempt === attempt) return { meetLink: await meetLinkOf(existing) };
      if (status !== 409) throw err;

      const stillThere =
        existing && existing.status !== "cancelled" && Date.parse(existing.start?.dateTime ?? "") === call.slot.start;
      if (stillThere) return "taken";
      turn++;
    }
  }
  return "taken";
}
