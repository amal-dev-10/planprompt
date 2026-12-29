import { APP_SIGNUP_URL } from "./site";

/**
 * Plans, prices and answers for the /pricing page.
 * Change a price or limit here and the cards, table and yearly totals all follow.
 */

export const PRICING_URL = "/pricing";

/** Percentage taken off when paying for a year up front. */
export const ANNUAL_DISCOUNT_PERCENT = 20;

/** Where Enterprise enquiries go: the "Talk to our team" form. */
const TALK_URL = "/get-started#talk";

export type Billing = "monthly" | "annual";

export type Plan = {
  id: string;
  name: string;
  /** Who it suits, in one line */
  line: string;
  /** Rupees a month on monthly billing; null when priced individually */
  monthly: number | null;
  users: string;
  clients: string;
  assessments: string;
  whiteLabel: boolean;
  crm: boolean;
  future: boolean;
  api: boolean;
  cta: string;
  href: string;
};

export const PLANS: Plan[] = [
  {
    id: "basic-solo",
    name: "Basic Solo",
    line: "For a financial professional building a practice.",
    monthly: 1299,
    users: "1",
    clients: "Up to 150",
    assessments: "300",
    whiteLabel: false,
    crm: false,
    future: false,
    api: false,
    cta: "Choose Basic Solo",
    href: APP_SIGNUP_URL,
  },
  {
    id: "solo-growth",
    name: "Solo Growth",
    line: "For a solo financial professional with a larger client base.",
    monthly: 2999,
    users: "1",
    clients: "Up to 500",
    assessments: "1,000",
    whiteLabel: false,
    crm: false,
    future: false,
    api: false,
    cta: "Choose Solo Growth",
    href: APP_SIGNUP_URL,
  },
  {
    id: "basic-team",
    name: "Basic Team",
    line: "For a small team that wants its own brand on reports.",
    monthly: 3999,
    users: "3",
    clients: "Up to 300",
    assessments: "600",
    whiteLabel: true,
    crm: false,
    future: false,
    api: false,
    cta: "Choose Basic Team",
    href: APP_SIGNUP_URL,
  },
  {
    id: "premium-team",
    name: "Premium Team",
    line: "For a growing team that works from a CRM.",
    monthly: 4999,
    users: "5",
    clients: "Up to 500",
    assessments: "1,000",
    whiteLabel: true,
    crm: true,
    future: true,
    api: false,
    cta: "Choose Premium Team",
    href: APP_SIGNUP_URL,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    line: "For large firms and distribution partners who need PlanPrompt inside their own platform.",
    monthly: null,
    users: "Unlimited",
    clients: "Unlimited",
    assessments: "Custom",
    whiteLabel: true,
    crm: true,
    future: true,
    api: true,
    cta: "Talk to our team",
    href: TALK_URL,
  },
];

/** Cards are grouped by who is buying. */
export const PLAN_GROUPS = [
  { title: "Working on your own", ids: ["basic-solo", "solo-growth"] },
  { title: "Working as a team", ids: ["basic-team", "premium-team"] },
] as const;

/** Yes/no features, in the order the cards and table show them. */
export const FEATURES = [
  { key: "whiteLabel", label: "White-label reports" },
  { key: "crm", label: "CRM integration" },
  { key: "future", label: "All future assessments and reports" },
  { key: "api", label: "Full API access for integrations" },
] as const;

export const REPORTS_LABEL = "Financial professional and client reports";

/** Total for a year paid up front, to the nearest rupee. */
export function annualTotal(monthly: number) {
  return Math.round((monthly * 12 * (100 - ANNUAL_DISCOUNT_PERCENT)) / 100);
}

export function rupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const PRICING_FAQS = [
  {
    q: "What does every plan include?",
    a: "PlanPrompt's core behavioural assessments, with a report for you and a report for your client.",
  },
  {
    q: "How does annual billing work?",
    a: `You pay for the year up front and save ${ANNUAL_DISCOUNT_PERCENT}% compared with paying monthly.`,
  },
  {
    q: "What are white-label reports?",
    a: "Reports that carry your firm's branding instead of ours. They're included in Basic Team, Premium Team and Enterprise.",
  },
  {
    q: "How are payments handled?",
    a: "All payments are processed securely by Stripe.",
  },
  {
    q: "How is Enterprise priced?",
    a: "It depends on your users, assessments and integrations. Tell us about your firm and we'll put together a plan that fits.",
  },
];
