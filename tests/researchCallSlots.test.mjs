import assert from "node:assert/strict";
import { test } from "node:test";
import { freeSlots, groupByDay, workingSlots } from "../lib/researchCallSlots.ts";

const ist = {
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  weekdays: [1, 2, 3, 4, 5],
  opens: "10:00",
  closes: "18:00",
  callMinutes: 30,
  noticeHours: 12,
  daysAhead: 7,
};
const at = (iso) => Date.parse(iso);
const starts = (slots) => slots.map((s) => new Date(s.start).toISOString());

test("offers weekday slots inside working hours in the host's time zone", () => {
  // Sunday 3 Jan 2027, 09:00 IST
  const slots = workingSlots(ist, at("2027-01-03T09:00:00+05:30"));
  assert.equal(slots.length, 5 * 16);
  assert.equal(slots[0].start, at("2027-01-04T10:00:00+05:30"));
  assert.equal(slots[15].end, at("2027-01-04T18:00:00+05:30"));
});

test("uses the host's date, not UTC's, late in the evening", () => {
  // Monday 02:00 IST is still Sunday in UTC
  const slots = workingSlots({ ...ist, noticeHours: 1 }, at("2027-01-04T02:00:00+05:30"));
  assert.equal(slots[0].start, at("2027-01-04T10:00:00+05:30"));
});

test("respects the notice period", () => {
  const slots = workingSlots({ ...ist, noticeHours: 2 }, at("2027-01-04T10:10:00+05:30"));
  assert.equal(slots[0].start, at("2027-01-04T12:30:00+05:30"));
});

test("drops slots that overlap busy time and keeps back-to-back ones", () => {
  const day = workingSlots(ist, at("2027-01-03T09:00:00+05:30")).slice(0, 16);
  const free = freeSlots(day, [{ start: at("2027-01-04T11:15:00+05:30"), end: at("2027-01-04T12:00:00+05:30") }]);
  assert.deepEqual(
    starts(day).filter((s) => !starts(free).includes(s)),
    [new Date("2027-01-04T11:00:00+05:30").toISOString(), new Date("2027-01-04T11:30:00+05:30").toISOString()],
  );
});

test("keeps local hours when the clocks change", () => {
  const ny = { ...ist, timeZone: "America/New_York", daysAhead: 4 };
  // Clocks go forward on Sunday 14 March 2027
  const slots = workingSlots(ny, at("2027-03-11T09:00:00-05:00"));
  assert.ok(starts(slots).includes("2027-03-12T15:00:00.000Z"));
  assert.ok(starts(slots).includes("2027-03-15T14:00:00.000Z"));
});

test("groups by day and leaves out full days", () => {
  const slots = workingSlots(ist, at("2027-01-03T09:00:00+05:30"));
  const free = freeSlots(slots, [{ start: at("2027-01-04T00:00:00+05:30"), end: at("2027-01-05T00:00:00+05:30") }]);
  const days = groupByDay(free, ist.timeZone);
  assert.deepEqual(days.map((d) => d.date), ["2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08"]);
  assert.equal(days[0].slots.length, 16);
});
