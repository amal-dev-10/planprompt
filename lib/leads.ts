import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * The one place every form submission ends up: research downloads, event
 * registrations, event-update sign-ups and Get Started enquiries.
 *
 * Where leads go is not decided yet, so for now each lead is:
 * - logged on the server,
 * - in development, appended to .data/leads.ndjson (git-ignored) so you can see them,
 * - POSTed as JSON to LEADS_WEBHOOK_URL when that env var is set. A webhook works
 *   with Zapier, Make, a Google Apps Script (Sheets), or most CRMs.
 *
 * To send leads somewhere else later, change only this function.
 */

export type LeadSource = "research-download" | "event-registration" | "event-updates" | "enquiry" | "research-call";

export type Lead = {
  source: LeadSource;
  /** What it was about: the paper or event slug, or "get-started" */
  ref: string;
  name?: string;
  email: string;
  organisation?: string;
  role?: string;
  details?: Record<string, string | string[]>;
};

export async function recordLead(lead: Lead): Promise<void> {
  const entry = { ...lead, receivedAt: new Date().toISOString() };
  console.info("[lead]", JSON.stringify(entry));

  if (process.env.NODE_ENV === "development") {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "leads.ndjson"), JSON.stringify(entry) + "\n");
  }

  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(entry),
    });
    if (!res.ok) throw new Error(`Lead webhook failed with ${res.status}`);
  }
}
