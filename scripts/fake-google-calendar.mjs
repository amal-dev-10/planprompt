/**
 * A stand-in for Google Calendar, for trying the booking flow without a Google
 * account. Nothing is sent to anyone. Run `npm run calendar:fake`, then start
 * the site with these in .env.local:
 *
 *   GOOGLE_CALENDAR_FAKE_URL=http://127.0.0.1:4010
 *   GOOGLE_CLIENT_ID=fake
 *   GOOGLE_CLIENT_SECRET=fake
 *   GOOGLE_REFRESH_TOKEN=fake
 *
 * Open http://127.0.0.1:4010/mode/<name> to switch behaviour:
 *   normal   some times are busy, bookings work
 *   full     no free times
 *   race     times look free, but someone else gets the slot first
 *   nomeet   the account can't create Meet links
 *   slowmeet the Meet link is only ready a second after the booking
 *   lost     the booking is saved but the reply never arrives
 *   readonly times load, but booking fails
 *   down     Google is unavailable
 * http://127.0.0.1:4010/events lists what was booked. /reset clears it.
 */
import { createServer } from "node:http";

const PORT = Number(process.env.PORT ?? 4010);
const DAY = 864e5;
const MEET_LINK = "https://meet.google.com/fake-link-xyz";
let mode = "normal";
let events = new Map();

function busy(from, to) {
  if (mode === "full") return [{ start: new Date(from), end: new Date(to) }];
  const blocks = [];
  for (let day = Math.floor(from / DAY) * DAY; day < to; day += DAY) {
    blocks.push([day + 5.5 * 36e5, day + 7 * 36e5]); // 11:00–12:30 IST every day
    blocks.push([day + 9.75 * 36e5, day + 10 * 36e5]); // 15:15–15:30 IST every day
  }
  if (mode !== "race") {
    for (const e of events.values()) {
      if (e.status !== "cancelled") blocks.push([Date.parse(e.start.dateTime), Date.parse(e.end.dateTime)]);
    }
  }
  return blocks
    .filter(([start, end]) => start < to && end > from)
    .map(([start, end]) => ({ start: new Date(start), end: new Date(end) }));
}

createServer(async (req, res) => {
  let body = "";
  for await (const chunk of req) body += chunk;
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const send = (status, data) => {
    console.log(mode, req.method, url.pathname, status);
    res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(data, null, 2));
  };
  const fail = (status, message) => send(status, { error: { code: status, message } });

  if (url.pathname.startsWith("/mode/")) return send(200, { mode: (mode = url.pathname.slice(6)) });
  if (url.pathname === "/events") return send(200, [...events.values()]);
  if (url.pathname === "/reset") return (events = new Map()), send(200, {});

  if (mode === "down") return fail(503, "Service unavailable");
  if (url.pathname === "/token") return send(200, { access_token: "fake", expires_in: 3600 });
  if (url.pathname === "/calendar/v3/freeBusy") {
    const { timeMin, timeMax, items } = JSON.parse(body);
    return send(200, { calendars: { [items[0].id]: { busy: busy(Date.parse(timeMin), Date.parse(timeMax)) } } });
  }

  const [, id] = url.pathname.match(/^\/calendar\/v3\/calendars\/[^/]+\/events(?:\/(\w+))?$/) ?? [];
  if (req.method === "GET" && id && events.get(id)?.meetReadyAt < Date.now()) {
    events.set(id, { ...events.get(id), meetReadyAt: undefined, hangoutLink: MEET_LINK, conferenceData: undefined });
  }
  if (req.method === "GET" && id) return events.has(id) ? send(200, events.get(id)) : fail(404, "Not Found");
  if (req.method === "POST") {
    if (mode === "readonly") return fail(403, "Forbidden");
    const event = JSON.parse(body);
    if (!/^[a-v0-9]{5,1024}$/.test(event.id)) return fail(400, "Invalid resource id value.");
    if (mode === "race" && !events.has(event.id)) {
      events.set(event.id, { ...event, status: "confirmed", extendedProperties: {} });
    }
    if (events.has(event.id)) return fail(409, "The requested identifier already exists.");
    const meet = url.searchParams.get("conferenceDataVersion") === "1";
    if (meet && mode === "nomeet") return fail(400, "Invalid conference type value.");
    const saved = {
      ...event,
      status: "confirmed",
      sendUpdates: url.searchParams.get("sendUpdates"),
      ...(meet && mode !== "slowmeet" && { hangoutLink: MEET_LINK }),
      ...(meet && mode === "slowmeet" && {
        meetReadyAt: Date.now() + 1000,
        conferenceData: { createRequest: { status: { statusCode: "pending" } } },
      }),
    };
    events.set(event.id, saved);
    if (mode === "lost") return fail(503, "Backend Error");
    return send(200, saved);
  }
  fail(404, "Not Found");
}).listen(PORT, "127.0.0.1", () => console.log(`Fake Google Calendar on http://127.0.0.1:${PORT}`));
