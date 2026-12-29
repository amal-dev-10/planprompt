/**
 * Works out which research-call times to offer: working hours, minus what's
 * already busy on the calendar. Pure functions, so they can be tested on their own.
 */

export type Schedule = {
  /** IANA time zone the working hours are in */
  timeZone: string;
  /** Short name shown next to times */
  timeZoneLabel: string;
  /** 0 = Sunday … 6 = Saturday */
  weekdays: readonly number[];
  /** "HH:mm", 24-hour */
  opens: string;
  closes: string;
  /** Length of one call; a new slot starts every this many minutes */
  callMinutes: number;
  /** How much warning the host gets before a call */
  noticeHours: number;
  /** How far ahead people can book */
  daysAhead: number;
};

export type Interval = { start: number; end: number };
export type SlotDay = { date: string; label: string; slots: { start: string; label: string }[] };

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** The clock reading in `timeZone` at an instant, expressed as if it were UTC. */
function wallClock(instant: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(instant);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
}

/** The instant at which clocks in `timeZone` show `wall` (see wallClock). */
function toInstant(wall: number, timeZone: string): number {
  const guess = wall - (wallClock(wall, timeZone) - wall);
  // A second pass settles days when the clocks change.
  return guess + (wall - wallClock(guess, timeZone));
}

/** Every slot inside working hours, from the notice period to the booking limit. */
export function workingSlots(schedule: Schedule, now: number): Interval[] {
  const { timeZone, callMinutes } = schedule;
  const today = Math.floor(wallClock(now, timeZone) / DAY) * DAY;
  const earliest = now + schedule.noticeHours * 60 * MINUTE;
  const slots: Interval[] = [];
  for (let i = 0; i <= schedule.daysAhead; i++) {
    const midnight = today + i * DAY;
    if (!schedule.weekdays.includes(new Date(midnight).getUTCDay())) continue;
    for (let m = minutesOf(schedule.opens); m + callMinutes <= minutesOf(schedule.closes); m += callMinutes) {
      const start = toInstant(midnight + m * MINUTE, timeZone);
      if (start >= earliest) slots.push({ start, end: start + callMinutes * MINUTE });
    }
  }
  return slots;
}

/** Slots that don't touch any busy period. Back-to-back is fine. */
export function freeSlots(slots: Interval[], busy: Interval[]): Interval[] {
  return slots.filter((s) => !busy.some((b) => b.start < s.end && b.end > s.start));
}

export function dayLabel(instant: number, timeZone: string): string {
  return new Date(instant).toLocaleDateString("en-IN", { timeZone, weekday: "short", day: "numeric", month: "short" });
}

export function timeLabel(instant: number, timeZone: string): string {
  return new Date(instant).toLocaleTimeString("en-IN", { timeZone, hour: "numeric", minute: "2-digit", hour12: true });
}

/** Slots grouped by day, ready to show. Days with nothing free are left out. */
export function groupByDay(slots: Interval[], timeZone: string): SlotDay[] {
  const days = new Map<string, SlotDay>();
  for (const { start } of slots) {
    const date = new Date(wallClock(start, timeZone)).toISOString().slice(0, 10);
    if (!days.has(date)) days.set(date, { date, label: dayLabel(start, timeZone), slots: [] });
    days.get(date)!.slots.push({ start: new Date(start).toISOString(), label: timeLabel(start, timeZone) });
  }
  return [...days.values()];
}
