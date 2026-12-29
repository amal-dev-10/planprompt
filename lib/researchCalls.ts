import "server-only";
import { busyTimes, calendarConfigured, createCall } from "./googleCalendar";
import { dayLabel, freeSlots, groupByDay, timeLabel, workingSlots, type SlotDay } from "./researchCallSlots";
import { RESEARCH_CALL_SCHEDULE as schedule } from "./site";

export type Availability =
  /** Google Calendar isn't set up: ask for a preferred time instead */
  | { status: "off" }
  | { status: "error" }
  | { status: "ok"; days: SlotDay[] };

export async function getAvailability(): Promise<Availability> {
  if (!calendarConfigured()) return { status: "off" };
  try {
    const slots = workingSlots(schedule, Date.now());
    if (slots.length === 0) return { status: "ok", days: [] };
    const busy = await busyTimes(slots[0].start, slots[slots.length - 1].end);
    return { status: "ok", days: groupByDay(freeSlots(slots, busy), schedule.timeZone) };
  } catch (err) {
    console.error("[calendar]", err);
    return { status: "error" };
  }
}

/**
 * The invitation goes to whatever address was typed in, so web addresses are
 * broken up ("site.com" becomes "site. com"). That way nobody can use the form
 * to email clickable links to strangers.
 */
const unlink = (text: string) => text.replace(/:\/\//g, " ").replace(/\.(?=[^\s\d.])/g, ". ");

/** Google shows event descriptions as HTML. */
const html = (text: string) => unlink(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Books one of the offered times, after checking it again. */
export async function bookCall(
  startIso: string,
  visitor: { name: string; email: string; organisation: string; role: string; note: string },
): Promise<{ status: "taken" } | { status: "booked"; when: string; meetLink?: string }> {
  const start = Date.parse(startIso);
  // Only times we would offer ourselves, whatever the form sends.
  const slot = workingSlots(schedule, Date.now()).find((s) => s.start === start);
  if (!slot) return { status: "taken" };
  if (freeSlots([slot], await busyTimes(slot.start, slot.end)).length === 0) return { status: "taken" };

  const result = await createCall({
    slot,
    timeZone: schedule.timeZone,
    summary: `PlanPrompt research call: ${unlink(visitor.name)}`,
    description: [
      `Name: ${html(visitor.name)}`,
      `Organisation: ${html(visitor.organisation)}`,
      `Role: ${html(visitor.role)}`,
      ...(visitor.note ? [`Would like to talk about: ${html(visitor.note)}`] : []),
    ].join("\n"),
    attendee: { email: visitor.email, displayName: unlink(visitor.name) },
  });
  if (result === "taken") return { status: "taken" };
  const { timeZone, timeZoneLabel } = schedule;
  return {
    status: "booked",
    when: `${dayLabel(start, timeZone)}, ${timeLabel(start, timeZone)} ${timeZoneLabel}`,
    meetLink: result.meetLink,
  };
}
