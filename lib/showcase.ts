/**
 * Data for the per-tier showcase sections and hero visuals.
 *
 * Everything here is ILLUSTRATIVE sample data for the marketing page, and every
 * component that shows it labels it as such. Replace with real (anonymised)
 * figures before presenting anything as evidence.
 */

// ---------------------------------------------------------------------------
// Analysts: charts
// ---------------------------------------------------------------------------

/** Chart colours, validated with the dataviz palette validator (light surface, all checks pass). */
export const CHART = {
  stated: "#b8860b", // gold
  behavioural: "#0891b2", // teal
  grid: "#e7e7e7",
  axis: "#c2c2c2",
} as const;

export const RISK_GAP_CLIENTS = [
  { client: "A.K.", archetype: "Conservative Planner", stated: 35, behavioural: 30 },
  { client: "R.M.", archetype: "Opportunistic Strategist", stated: 70, behavioural: 82 },
  { client: "F.S.", archetype: "Focused Guardian", stated: 62, behavioural: 34 },
  { client: "V.P.", archetype: "Analytical Pragmatist", stated: 61, behavioural: 58 },
  { client: "M.S.", archetype: "Trusting Collaborator", stated: 55, behavioural: 41 },
  { client: "K.M.", archetype: "Confident Explorer", stated: 78, behavioural: 74 },
  { client: "S.K.", archetype: "Cautious Researcher", stated: 50, behavioural: 29 },
  { client: "N.R.", archetype: "Strategic Idealist", stated: 66, behavioural: 51 },
] as const;

export const BOOK_BY_TIER = [
  { tier: "Planners", clients: 41 },
  { tier: "Collaborators", clients: 34 },
  { tier: "Adventurers", clients: 23 },
  { tier: "Analysts", clients: 22 },
] as const;

/** Headline figures derived from the sample data above (never typed in by hand). */
export function riskGapStats() {
  const gaps = RISK_GAP_CLIENTS.map((c) => c.behavioural - c.stated);
  const avgAbsGap = Math.round(gaps.reduce((s, g) => s + Math.abs(g), 0) / gaps.length);
  const overstated = gaps.filter((g) => g <= -15).length;
  const total = BOOK_BY_TIER.reduce((s, t) => s + t.clients, 0);
  return { avgAbsGap, overstated, sample: RISK_GAP_CLIENTS.length, bookSize: total };
}

/** Hero data card for Analysts: one client's four dimension scores. */
export const ANALYST_HERO = {
  client: "Vikram P., 47 · Hyderabad",
  archetype: "Analytical Pragmatist",
  scores: [
    { dimension: "Risk tolerance", value: 58 },
    { dimension: "Values clarity", value: 74 },
    { dimension: "Goal focus", value: 81 },
    { dimension: "Data reliance", value: 88 },
  ],
  stated: 61,
  behavioural: 58,
};

// ---------------------------------------------------------------------------
// Planners: onboarding process
// ---------------------------------------------------------------------------

export const PLANNER_STEPS = [
  {
    when: "Day 0",
    title: "Send the assessment",
    body: "One link to the client. Same questions, same order, every time.",
    record: "Assessment sent",
  },
  {
    when: "Day 1",
    title: "Profile is ready",
    body: "Archetype and four-dimension scores, saved to the client's file automatically.",
    record: "Behavioural profile saved",
  },
  {
    when: "First meeting",
    title: "Walk through it together",
    body: "Use the talking points so every first meeting covers the same ground.",
    record: "Meeting notes linked",
  },
  {
    when: "Recommendation",
    title: "Record the reasoning",
    body: "Link each recommendation to the traits behind it, alongside your suitability notes.",
    record: "Rationale documented",
  },
  {
    when: "Every 6 months",
    title: "Review and re-check",
    body: "A reminder to re-run the assessment and compare with the last profile.",
    record: "Review scheduled",
  },
] as const;

export const PLANNER_FILE = {
  client: "Suresh K., 56",
  archetype: "Conservative Planner",
  fields: [
    { label: "Risk tolerance", value: "Low · 28/100" },
    { label: "Core value", value: "Capital protection" },
    { label: "Top priority", value: "Retirement income, 2029" },
  ],
};

// ---------------------------------------------------------------------------
// Adventurers: opportunity match
// ---------------------------------------------------------------------------

export type Readiness = "ready" | "frame" | "not-now";

export const ADVENTURER_CLIENTS = ["Karan, 34", "Fatima, 36", "Rahul, 36", "Meera, 38", "Vikram, 47", "Suresh, 56"] as const;

export const ADVENTURER_IDEAS: {
  idea: string;
  verdicts: { readiness: Readiness; why: string }[];
}[] = [
  {
    idea: "Small-cap fund",
    verdicts: [
      { readiness: "ready", why: "High tolerance, long horizon" },
      { readiness: "not-now", why: "Would sell in the first dip" },
      { readiness: "frame", why: "Keen, but set position limits" },
      { readiness: "frame", why: "Discuss with spouse first" },
      { readiness: "frame", why: "Wants the data on drawdowns" },
      { readiness: "not-now", why: "Retiring in 2029" },
    ],
  },
  {
    idea: "International equity",
    verdicts: [
      { readiness: "ready", why: "Values diversification" },
      { readiness: "frame", why: "Lead with currency risk" },
      { readiness: "ready", why: "Likes new ideas" },
      { readiness: "frame", why: "Explain it to both partners" },
      { readiness: "ready", why: "Has read the research" },
      { readiness: "not-now", why: "Prefers familiar holdings" },
    ],
  },
  {
    idea: "Balanced advantage fund",
    verdicts: [
      { readiness: "frame", why: "May find it too slow" },
      { readiness: "ready", why: "Lower swings suit her" },
      { readiness: "frame", why: "Pitch it as a base, not the bet" },
      { readiness: "ready", why: "Fits joint home goal" },
      { readiness: "ready", why: "Clear rules appeal" },
      { readiness: "ready", why: "Steady income focus" },
    ],
  },
];

/** Fixed status palette (dataviz reference); always shown with an icon and a label. */
export const READINESS: Record<Readiness, { label: string; icon: string; color: string }> = {
  ready: { label: "Ready", icon: "✓", color: "#0aac23" },
  frame: { label: "Frame it carefully", icon: "!", color: "#fbb315" },
  "not-now": { label: "Not now", icon: "✕", color: "#dc3c3d" },
};

// ---------------------------------------------------------------------------
// Collaborators: conversation and family alignment
// ---------------------------------------------------------------------------

export const COLLAB_CHAT: { from: "adviser" | "meera" | "arjun"; text: string }[] = [
  { from: "adviser", text: "Before we talk about funds, I'd love to understand what matters most to you both." },
  { from: "meera", text: "Honestly? Making sure we can look after my parents." },
  { from: "arjun", text: "And getting into our own home by 2027." },
  { from: "adviser", text: "Your profiles agree on both of those. Let's build the plan around them first." },
];

export const COLLAB_ALIGNMENT = {
  meera: ["Career-break fund"],
  shared: ["Supporting parents", "Own home by 2027", "Children's education"],
  arjun: ["Retire by 55"],
};
