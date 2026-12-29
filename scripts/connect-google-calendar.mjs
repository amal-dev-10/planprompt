/**
 * Connects the Google account that hosts research calls. Run once:
 *   npm run calendar:connect
 *
 * Opens a local page, sends you to Google to approve access, and saves the
 * resulting refresh token in .env.local. The token is never printed.
 * It only reads busy times to check the connection; it creates nothing.
 */
import { createHash, randomBytes } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import nextEnv from "@next/env";

const ENV_FILE = ".env.local";
const SCOPES = [
  "https://www.googleapis.com/auth/calendar.freebusy", // see when the host is busy
  "https://www.googleapis.com/auth/calendar.events.owned", // add bookings to the host's own calendar
];

nextEnv.loadEnvConfig(process.cwd(), true, { info() {}, error: console.error });
const { GOOGLE_CLIENT_ID: clientId, GOOGLE_CLIENT_SECRET: clientSecret } = process.env;
if (!clientId || !clientSecret) {
  console.error(`Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to ${ENV_FILE} first. See docs/google-calendar-setup.md`);
  process.exit(1);
}

const state = randomBytes(16).toString("hex");
const verifier = randomBytes(48).toString("base64url");
let redirectUri;

const server = createServer(async (req, res) => {
  const url = new URL(req.url, redirectUri);
  if (url.pathname !== "/") return res.writeHead(404).end();
  if (url.searchParams.get("state") !== state) return res.writeHead(400).end("This link doesn't match. Please run the command again.");
  let failure;
  try {
    if (!url.searchParams.get("code")) throw new Error(`Google said: ${url.searchParams.get("error")}`);
    await connect(url.searchParams.get("code"));
  } catch (err) {
    failure = err;
  }
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end(failure ? "That didn't work. See the terminal for details." : "Connected. You can close this tab.");
  if (failure) console.error(`\nNot connected. ${failure.message}`);
  else console.log(`\nConnected. Saved to ${ENV_FILE}. Restart the site to use it.`);
  server.close();
  server.closeAllConnections();
  process.exitCode = failure ? 1 : 0;
});

server.listen(0, "127.0.0.1", () => {
  redirectUri = `http://127.0.0.1:${server.address().port}`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: SCOPES.join(" "),
    state,
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256",
    // Both are needed for Google to hand back a refresh token every time.
    access_type: "offline",
    prompt: "consent",
  });
  console.log("Open this link, sign in as the account that will host the calls, and approve both permissions:\n");
  console.log(`https://accounts.google.com/o/oauth2/v2/auth?${params}\n`);
  console.log("Waiting… (Ctrl+C to stop)");
});

async function connect(code) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      code_verifier: verifier,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    }),
  });
  const token = await res.json();
  if (!res.ok) throw new Error(`${token.error}: ${token.error_description ?? ""}`);
  const granted = (token.scope ?? "").split(" ");
  if (!SCOPES.every((s) => granted.includes(s))) throw new Error("Please run it again and tick both calendar permissions.");
  if (!token.refresh_token) throw new Error("Google didn't return a long-lived approval. Please run it again.");

  const id = process.env.GOOGLE_CALENDAR_ID || "primary";
  const check = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    headers: { authorization: `Bearer ${token.access_token}`, "content-type": "application/json" },
    body: JSON.stringify({
      timeMin: new Date().toISOString(),
      timeMax: new Date(Date.now() + 864e5).toISOString(),
      items: [{ id }],
    }),
  });
  const result = await check.json();
  if (!check.ok) throw new Error(result.error?.message ?? "The calendar couldn't be read.");
  const problem = Object.values(result.calendars ?? {})[0]?.errors?.[0]?.reason;
  if (problem) throw new Error(`Calendar "${id}" can't be read (${problem}). Check GOOGLE_CALENDAR_ID.`);

  const current = await readFile(ENV_FILE, "utf8");
  const line = `GOOGLE_REFRESH_TOKEN=${token.refresh_token}`;
  const next = /^GOOGLE_REFRESH_TOKEN=.*$/m.test(current)
    ? current.replace(/^GOOGLE_REFRESH_TOKEN=.*$/m, () => line)
    : `${current.trimEnd()}\n${line}\n`;
  await writeFile(ENV_FILE, next, { mode: 0o600 });
}
