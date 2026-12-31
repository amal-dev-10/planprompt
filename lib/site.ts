/**
 * Site-wide content shared by the Research, Events and Get Started pages.
 * Edit copy here; components never hard-code it.
 */
import type { Schedule } from "./researchCallSlots";

/** Self-serve sign-up in the PlanPrompt app (the "Start now" path on Get Started). */
export const APP_SIGNUP_URL = "https://app.planprompt.ai/sign-up";

/** Who is filling in a form. Used by every lead form so the team can segment. */
export const ROLES = ["Financial professional", "Distributor", "Platform", "Institution", "Academic"] as const;
export type Role = (typeof ROLES)[number];

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

/** The three PlanPrompt assessments. */
export const PRODUCTS = [
  {
    id: "risk-suraksha",
    name: "Risk Suraksha",
    line: "Structured risk profiling for better suitability conversations.",
  },
  {
    id: "wealth-dharma",
    name: "Wealth Dharma",
    line: "Understand each client's financial decision style.",
  },
  {
    id: "wealth-siddhant",
    name: "Wealth Siddhant",
    line: "Explore values, goals and family priorities.",
  },
] as const;

export type ProductId = (typeof PRODUCTS)[number]["id"];

export function isProductId(value: unknown): value is ProductId {
  return typeof value === "string" && PRODUCTS.some((p) => p.id === value);
}

/**
 * Main navigation, shown on every page. Kept short on purpose: Sample report
 * and Research call are linked from the pages and the footer.
 */
export const NAV = [
  { href: "/about-us", label: "About Us" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/advisers-mfds", label: "Advisers & MFDs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/research", label: "Research" },
  { href: "/events", label: "Events" },
] as const;

// ---------------------------------------------------------------------------
// Research call: a 1:1 conversation with the PlanPrompt team
// ---------------------------------------------------------------------------

/**
 * When research calls can be booked. Times already busy on the host's Google
 * Calendar are taken out automatically. Setup: docs/google-calendar-setup.md
 */
export const RESEARCH_CALL_SCHEDULE: Schedule = {
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  weekdays: [1, 2, 3, 4, 5],
  opens: "10:00",
  closes: "18:00",
  callMinutes: 30,
  noticeHours: 12,
  daysAhead: 14,
};

export const RESEARCH_CALL = {
  duration: "20–30 minutes",
  format: "One-to-one video call",
  topics: [
    { title: "Investor psychology", body: "How your clients really think and feel about money, risk and markets." },
    { title: "Risk profiling", body: "What works in your risk conversations today, and what doesn't." },
    { title: "Client relationships", body: "How trust is built and kept, especially when markets fall." },
    { title: "Your experience", body: "Your day-to-day: onboarding, reviews, documentation and the tools you use." },
  ],
  /** Time windows offered when live times aren't available (IST) */
  windows: ["10 am – 12 pm", "12 – 2 pm", "2 – 4 pm", "4 – 6 pm"],
  faqs: [
    {
      q: "Is this a sales call?",
      a: "No. It's a research conversation. We want to learn from your experience with clients. If you'd like to see PlanPrompt afterwards, just ask.",
    },
    {
      q: "Who should book?",
      a: "Mutual fund distributors, registered investment advisers and anyone else who advises clients on their money in India.",
    },
    {
      q: "Do I need to prepare anything?",
      a: "No. Come as you are. Real examples from your practice are welcome, but please don't share client names or personal data.",
    },
    {
      q: "How will I join?",
      a: "You'll receive a calendar invitation with a video-call link for the time you book.",
    },
  ],
} as const;
