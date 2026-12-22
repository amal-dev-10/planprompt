/**
 * All personalised content for the landing page lives here.
 *
 * - `GENERAL` is shown at `/` to visitors we know nothing about.
 * - `TIERS` holds one entry per personality tier, served at `/for/<slug>`.
 *   Once a visitor has seen a tier page, proxy.ts remembers it in a cookie
 *   and serves that version at `/` too.
 *
 * To change copy, edit this file only. Components never hard-code tier text.
 */

export const TIER_SLUGS = [
  "planners",
  "adventurers",
  "collaborators",
  "analysts",
] as const;

export type TierSlug = (typeof TIER_SLUGS)[number];

export const TIER_COOKIE = "pp_tier";

export function isTierSlug(value: unknown): value is TierSlug {
  return (
    typeof value === "string" &&
    (TIER_SLUGS as readonly string[]).includes(value)
  );
}

/** Where "Discover your financial personality" points. Swap for the real quiz URL. */
export const QUIZ_URL = "/#archetypes";
/** Where "Get started" / "Book a demo" point: the page with both the self-serve and talk-to-us paths. */
export const SIGNUP_URL = "/get-started";

// ---------------------------------------------------------------------------
// Archetypes (the 16 personalities, grouped into the 4 tiers)
// ---------------------------------------------------------------------------

export type Archetype = {
  name: string;
  /** Placeholder emoji, rendered as a silhouette. Replace with the real SVG icons. */
  icon: string;
};

export type TierGroup = {
  slug: TierSlug;
  /** Singular, e.g. "Planner" */
  name: string;
  /** Plural, e.g. "Planners" */
  plural: string;
  tagline: string;
  /** Card style in the archetype grid, matching the existing design */
  card: "gold" | "purple" | "lavender" | "white";
  /** Welcome picker card: first-person line, a short description and a placeholder emoji icon */
  pick: { line: string; detail: string; icon: string };
  archetypes: Archetype[];
};

export const TIER_GROUPS: TierGroup[] = [
  {
    slug: "planners",
    name: "Planner",
    plural: "Planners",
    tagline: "Structured, steady, protective",
    card: "gold",
    pick: { line: "I always have a plan.", detail: "Structure, process and records you can stand behind.", icon: "🐘" },
    archetypes: [
      { name: "Conservative Planner", icon: "🐢" },
      { name: "Thoughtful Planner", icon: "🦌" },
      { name: "Resilient Planner", icon: "🦬" },
      { name: "Focused Guardian", icon: "🐂" },
      { name: "Independent Traditionalist", icon: "🐘" },
    ],
  },
  {
    slug: "adventurers",
    name: "Adventurer",
    plural: "Adventurers",
    tagline: "Bold, opportunistic, forward-looking",
    card: "purple",
    pick: { line: "I spot it before anyone else.", detail: "Opportunities, conviction and moving fast.", icon: "🦅" },
    archetypes: [
      { name: "Adventurous Independent", icon: "🦅" },
      { name: "Confident Explorer", icon: "🐎" },
      { name: "Opportunistic Strategist", icon: "🦚" },
      { name: "Calculated Innovator", icon: "🦜" },
      { name: "Strategic Idealist", icon: "🦁" },
    ],
  },
  {
    slug: "collaborators",
    name: "Collaborator",
    plural: "Collaborators",
    tagline: "Trusting, relational, values-led",
    card: "lavender",
    pick: { line: "I really listen to my clients.", detail: "Trust, family and values-led advice.", icon: "🦢" },
    archetypes: [
      { name: "Trusting Collaborator", icon: "🐄" },
      { name: "Adventurous Collaborator", icon: "🦢" },
      { name: "Socially Responsible Investor", icon: "🪷" },
    ],
  },
  {
    slug: "analysts",
    name: "Analyst",
    plural: "Analysts",
    tagline: "Evidence-driven, careful, sceptical",
    card: "white",
    pick: { line: "I check the numbers myself.", detail: "Evidence, method and clear reasoning.", icon: "🦉" },
    archetypes: [
      { name: "Balanced Skeptic", icon: "🦉" },
      { name: "Analytical Pragmatist", icon: "🐒" },
      { name: "Cautious Researcher", icon: "🐜" },
    ],
  },
];

export function getTierGroup(slug: TierSlug): TierGroup {
  return TIER_GROUPS.find((g) => g.slug === slug)!;
}

// ---------------------------------------------------------------------------
// Page content
// ---------------------------------------------------------------------------

/** Sections that can appear below the hero, in the order a tier lists them. */
export type SectionKey =
  | "showcase"
  | "problem"
  | "forYou"
  | "dimensions"
  | "howItWorks"
  | "archetypes"
  | "testimonial";

/** Which visual sits beside the hero copy. */
export type HeroVisual = "profile" | "data" | "file" | "signal" | "family";

export type PageContent = {
  slug: TierSlug | null;
  /** Section order below the hero; the CTA always comes last. Lead with what this type wants to see. */
  layout: SectionKey[];
  heroVisual: HeroVisual;
  /** Heading for the tier's own showcase section (charts, process, ideas or conversation). */
  showcase?: { eyebrow: string; heading: string; intro: string };
  meta: { title: string; description: string };
  /** CSS variable values applied to the page wrapper */
  theme: {
    accent: string;
    accentInk: string;
    tint: string;
    heroBg: string;
    heroFg: string;
    heroMuted: string;
    heroBtnBg: string;
    heroBtnFg: string;
    /** Background pattern for the hero */
    heroPattern: "none" | "grid" | "glow";
  };
  hero: {
    eyebrow: string;
    headline: string;
    /** Optional larger line between the headline and the paragraph */
    lead?: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryHref: string;
    note: string;
  };
  sampleClient: {
    name: string;
    archetype: string;
    risk: number;
    riskLabel: string;
    value: string;
    priority: string;
    decisionStyle: string;
    adviserNote: string;
  };
  forYou: {
    eyebrow: string;
    heading: string;
    intro: string;
    points: { title: string; body: string }[];
  };
  testimonial: { quote: string; attribution: string };
  cta: { heading: string; sub: string; button: string };
};

const PLACEHOLDER_ATTRIBUTION =
  "Sample quote. Replace with a real adviser testimonial before launch.";

export const GENERAL: PageContent = {
  slug: null,
  layout: ["problem", "forYou", "dimensions", "howItWorks", "archetypes", "testimonial"],
  heroVisual: "profile",
  meta: {
    title: "PlanPrompt — Behavioural finance for Indian advisers",
    description:
      "Understand the person behind the risk score — before you recommend a single product.",
  },
  theme: {
    accent: "#5b34d6",
    accentInk: "#5b34d6",
    tint: "#eeeafc",
    heroBg: "#2a1b54",
    heroFg: "#ffffff",
    heroMuted: "#cbc4e8",
    heroBtnBg: "#ffffff",
    heroBtnFg: "#5b34d6",
    heroPattern: "glow",
  },
  hero: {
    eyebrow: "For Indian financial advisers",
    headline: "Behavioural finance for Indian advisers.",
    lead: "Understand the person behind the risk score — before you recommend a single product.",
    sub: "Most advice starts with a risk number. PlanPrompt gives advisers a structured behavioural view of each client's risk, values, priorities and decision style first — so every recommendation starts with real understanding, not just a score.",
    primaryCta: "Get started",
    secondaryCta: "Discover your financial personality",
      secondaryHref: QUIZ_URL,
    note: "Built for RIAs, MFDs and wealth managers in India",
  },
  sampleClient: {
    name: "Ananya R., 41 · Pune",
    archetype: "Thoughtful Planner",
    risk: 46,
    riskLabel: "Moderate",
    value: "Family security",
    priority: "Daughter's education, 2032",
    decisionStyle: "Deliberate, consults spouse",
    adviserNote:
      "Lead with goal safety before returns. Expect questions after any market dip.",
  },
  forYou: {
    eyebrow: "Why PlanPrompt",
    heading: "Advice that fits the person, not just the score",
    intro:
      "Two clients with the same risk score can react in opposite ways to the same market fall. PlanPrompt shows you why.",
    points: [
      {
        title: "Fewer mismatched recommendations",
        body: "See values and priorities before you suggest a product, so what you recommend fits how the client actually lives.",
      },
      {
        title: "Calmer clients in volatile markets",
        body: "Know in advance who needs reassurance and who needs data, and prepare those conversations early.",
      },
      {
        title: "A clear record of why",
        body: "Every recommendation links back to a documented behavioural profile that supports your suitability notes.",
      },
    ],
  },
  testimonial: {
    quote:
      "For the first time, my client conversations start with who the person is, not what box they ticked.",
    attribution: PLACEHOLDER_ATTRIBUTION,
  },
  cta: {
    heading: "Start every recommendation with real understanding.",
    sub: "Set up your adviser account and send your first client assessment today.",
    button: "Get started",
  },
};

export const TIERS: Record<TierSlug, PageContent> = {
  planners: {
    slug: "planners",
    layout: ["howItWorks", "showcase", "forYou", "problem", "dimensions", "testimonial", "archetypes"],
    heroVisual: "file",
    showcase: {
      eyebrow: "Your process, step by step",
      heading: "Every client, the same clear path",
      intro: "Step through a client's onboarding and watch their file fill in. Nothing depends on memory.",
    },
    meta: {
      title: "For Planner advisers",
      description:
        "A structured, repeatable behavioural profile for every client, built for advisers who plan before they act.",
    },
    theme: {
      accent: "#8a6510",
      accentInk: "#7a590d",
      tint: "#fbf4e2",
      heroBg: "#fbf5e6",
      heroFg: "#2a1b54",
      heroMuted: "#5b5470",
      heroBtnBg: "#8a6510",
      heroBtnFg: "#ffffff",
      heroPattern: "none",
    },
    hero: {
      eyebrow: "For Planner advisers",
      headline: "A clear process for every client, before a single product.",
      sub: "You like advice that is structured, documented and repeatable. PlanPrompt turns each client's behaviour into a consistent profile you can file, revisit and defend, alongside the suitability records you already keep.",
      primaryCta: "Book a demo",
      secondaryCta: "See how it works",
      secondaryHref: "#how-it-works",
      note: "Same structured assessment for every client, every time",
    },
    sampleClient: {
      name: "Suresh K., 56 · Coimbatore",
      archetype: "Conservative Planner",
      risk: 28,
      riskLabel: "Low",
      value: "Capital protection",
      priority: "Retirement income from 2029",
      decisionStyle: "Methodical, wants it in writing",
      adviserNote:
        "Present a written plan with downside scenarios. Avoid last-minute changes.",
    },
    forYou: {
      eyebrow: "Built for Planners",
      heading: "Structure for advisers who plan before they act",
      intro:
        "You already follow a process. PlanPrompt adds the behavioural step most processes skip, without adding chaos to your week.",
      points: [
        {
          title: "Repeatable onboarding",
          body: "Every client gets the same structured behavioural assessment, so no first meeting depends on memory or mood.",
        },
        {
          title: "Records you can stand behind",
          body: "Each profile is dated and exportable, so your reasoning for every recommendation is on file.",
        },
        {
          title: "Fewer surprises at review time",
          body: "See who is likely to panic in a correction before it happens, and plan the conversation in advance.",
        },
      ],
    },
    testimonial: {
      quote:
        "We used to rely on a risk score and gut feel. Now every client file starts with the same structured profile.",
      attribution: PLACEHOLDER_ATTRIBUTION,
    },
    cta: {
      heading: "Bring structure to the very first conversation.",
      sub: "See the full onboarding flow, from assessment to filed profile, in a 20-minute walkthrough.",
      button: "Book a demo",
    },
  },

  adventurers: {
    slug: "adventurers",
    layout: ["showcase", "forYou", "problem", "dimensions", "howItWorks", "archetypes", "testimonial"],
    heroVisual: "signal",
    showcase: {
      eyebrow: "Opportunity match",
      heading: "Pick an idea. See who's ready for it.",
      intro: "Choose an idea and PlanPrompt sorts your clients by how ready they are, and how to pitch it to each.",
    },
    meta: {
      title: "For Adventurer advisers",
      description:
        "Know which clients are ready for a bolder idea and how to pitch it, in minutes.",
    },
    theme: {
      accent: "#6b3fdb",
      accentInk: "#5b34d6",
      tint: "#efe9fd",
      heroBg: "#2a1b54",
      heroFg: "#ffffff",
      heroMuted: "#cfc6ef",
      heroBtnBg: "#c1912a",
      heroBtnFg: "#1d1640",
      heroPattern: "glow",
    },
    hero: {
      eyebrow: "For Adventurer advisers",
      headline: "Move faster with clients without guessing what they can handle.",
      sub: "You spot opportunities early and like clients who can keep up. PlanPrompt shows you, in minutes, which clients are ready for a bolder idea and which need it framed differently.",
      primaryCta: "Get started free",
      secondaryCta: "See a sample report",
      secondaryHref: "/sample-report",
      note: "Profiles ready as soon as your client finishes the assessment",
    },
    sampleClient: {
      name: "Karan M., 34 · Bengaluru",
      archetype: "Confident Explorer",
      risk: 78,
      riskLabel: "High",
      value: "Independence",
      priority: "Financial freedom by 45",
      decisionStyle: "Fast, trusts own research",
      adviserNote:
        "Open with the opportunity, then agree position limits up front.",
    },
    forYou: {
      eyebrow: "Built for Adventurers",
      heading: "Turn behavioural insight into your edge",
      intro:
        "The best ideas fail when they reach the wrong client, or the right client in the wrong way. PlanPrompt helps you avoid both.",
      points: [
        {
          title: "Know who's ready for more",
          body: "See each client's real appetite for volatility and new ideas, beyond the risk score on their form.",
        },
        {
          title: "Pitch it the way they decide",
          body: "The profile tells you whether to lead with upside, evidence or reassurance, so a good idea lands well.",
        },
        {
          title: "Stand out from score-only advisers",
          body: "Offer prospects a behavioural review that no one else in their circle has given them.",
        },
      ],
    },
    testimonial: {
      quote:
        "I finally know which clients will love a new idea and which ones I need to walk through it slowly.",
      attribution: PLACEHOLDER_ATTRIBUTION,
    },
    cta: {
      heading: "Make insight your competitive edge.",
      sub: "Create your account and have your first client profile back today.",
      button: "Get started free",
    },
  },

  collaborators: {
    slug: "collaborators",
    layout: ["problem", "showcase", "testimonial", "forYou", "dimensions", "howItWorks", "archetypes"],
    heroVisual: "family",
    showcase: {
      eyebrow: "In the room",
      heading: "Conversations that start with them",
      intro: "See how a first meeting changes when both partners' priorities are on the table from the start.",
    },
    meta: {
      title: "For Collaborator advisers",
      description:
        "A shared, structured view of what each client and family values, so decisions are made together.",
    },
    theme: {
      accent: "#6a48c4",
      accentInk: "#5a3bb0",
      tint: "#f2eefd",
      heroBg: "#eeeafc",
      heroFg: "#2a1b54",
      heroMuted: "#5b5672",
      heroBtnBg: "#6a48c4",
      heroBtnFg: "#ffffff",
      heroPattern: "none",
    },
    hero: {
      eyebrow: "For Collaborator advisers",
      headline: "Advice that starts with listening, and shows it.",
      sub: "Your clients stay because they trust you. PlanPrompt gives that trust a structure: a shared view of what each client and their family value, so decisions feel made together, not sold.",
      primaryCta: "Book a conversation",
      secondaryCta: "See how it works",
      secondaryHref: "#how-it-works",
      note: "Designed to be reviewed together with your client",
    },
    sampleClient: {
      name: "Meera & Arjun S., 38 · Kochi",
      archetype: "Trusting Collaborator",
      risk: 52,
      riskLabel: "Moderate",
      value: "Supporting parents",
      priority: "Joint home purchase, 2027",
      decisionStyle: "Together, relies on adviser",
      adviserNote:
        "Meet both partners together. Agree on shared goals before discussing products.",
    },
    forYou: {
      eyebrow: "Built for Collaborators",
      heading: "Make every client feel understood",
      intro:
        "Relationships are your strength. PlanPrompt helps you show clients that you understand them, in a way they can see and share.",
      points: [
        {
          title: "Conversations, not interrogations",
          body: "Clients answer in plain language, and you walk through the results together, which makes the profile part of the relationship.",
        },
        {
          title: "Whole-family clarity",
          body: "Compare spouses' and family members' priorities before a joint decision, so nobody feels left out.",
        },
        {
          title: "Recommendations that reflect their values",
          body: "Match products to what clients care about, including sustainable and socially responsible preferences.",
        },
      ],
    },
    testimonial: {
      quote:
        "Clients tell me it's the first time an adviser asked what actually matters to their family.",
      attribution: PLACEHOLDER_ATTRIBUTION,
    },
    cta: {
      heading: "Give your client relationships a shared language.",
      sub: "Talk to us about how PlanPrompt fits into the way you already work with families.",
      button: "Book a conversation",
    },
  },

  analysts: {
    slug: "analysts",
    layout: ["showcase", "dimensions", "problem", "forYou", "howItWorks", "archetypes", "testimonial"],
    heroVisual: "data",
    showcase: {
      eyebrow: "The numbers",
      heading: "What a stated risk score misses",
      intro: "Stated risk (from a standard form) against behavioural risk (from PlanPrompt) for eight sample clients. Hover or tab through for values, or switch to the table.",
    },
    meta: {
      title: "For Analyst advisers",
      description:
        "A transparent, four-dimension behavioural method with a clear breakdown of every client result.",
    },
    theme: {
      accent: "#1d5e73",
      accentInk: "#18505f",
      tint: "#e8f1f4",
      heroBg: "#f6f7f9",
      heroFg: "#14182b",
      heroMuted: "#4f5568",
      heroBtnBg: "#1d5e73",
      heroBtnFg: "#ffffff",
      heroPattern: "grid",
    },
    hero: {
      eyebrow: "For Analyst advisers",
      headline: "Behavioural insight you can actually measure.",
      sub: "You want the method, not a marketing score. PlanPrompt scores each client across four behavioural dimensions and shows a transparent breakdown of every result.",
      primaryCta: "Explore the method",
      secondaryCta: "See a sample report",
      secondaryHref: "/sample-report",
      note: "Every score traces back to the answers behind it",
    },
    sampleClient: {
      name: "Vikram P., 47 · Hyderabad",
      archetype: "Analytical Pragmatist",
      risk: 61,
      riskLabel: "Moderate–high",
      value: "Long-term growth",
      priority: "Early retirement at 55",
      decisionStyle: "Data first, then decides alone",
      adviserNote:
        "Share the numbers and assumptions in advance. Expect detailed questions.",
    },
    forYou: {
      eyebrow: "Built for Analysts",
      heading: "A method you can inspect, not a black box",
      intro:
        "If you can't explain a score, you can't rely on it. PlanPrompt shows you how every result is built.",
      points: [
        {
          title: "Transparent scoring",
          body: "See which answers drive each dimension, so no client is reduced to a single unexplained number.",
        },
        {
          title: "Comparable across your book",
          body: "Sort, segment and track profile scores over time, so you can spot patterns across clients.",
        },
        {
          title: "Evidence behind every recommendation",
          body: "Link each recommendation to the behavioural traits that support it, so your reasoning is visible.",
        },
      ],
    },
    testimonial: {
      quote:
        "What sold me was seeing exactly why a client scored the way they did. I can defend every number.",
      attribution: PLACEHOLDER_ATTRIBUTION,
    },
    cta: {
      heading: "Inspect the method for yourself.",
      sub: "Get a walkthrough of the four dimensions, the scoring and a full sample report.",
      button: "Explore the method",
    },
  },
};

// ---------------------------------------------------------------------------
// Shared content (same for every visitor)
// ---------------------------------------------------------------------------

export type DimensionVisual =
  | { kind: "bars"; caption: string; bars: { label: string; value: number; muted?: boolean }[] }
  | { kind: "scales"; caption: string; scales: { left: string; right: string; value: number }[] };

/** The four dimensions. `visual` drives the animated example in the explorer. Illustrative data. */
export const DIMENSIONS: {
  name: string;
  body: string;
  question: string;
  visual: DimensionVisual;
}[] = [
  {
    name: "Risk",
    body: "How much volatility they can really live with, not just what they ticked on a form.",
    question: "“Your ₹10 lakh portfolio falls to ₹8.5 lakh in a month. What do you do?”",
    visual: {
      kind: "bars",
      caption: "Stated vs. behavioural risk: the gap is where surprises come from.",
      bars: [
        { label: "Stated on the risk form", value: 72, muted: true },
        { label: "Behavioural risk tolerance", value: 48 },
      ],
    },
  },
  {
    name: "Values",
    body: "What money is for: family security, independence, legacy, faith or impact.",
    question: "“Which of these would you protect first if money got tight?”",
    visual: {
      kind: "bars",
      caption: "What this client's money is really for, ranked.",
      bars: [
        { label: "Family security", value: 92 },
        { label: "Independence", value: 64 },
        { label: "Legacy", value: 41 },
        { label: "Social impact", value: 28 },
      ],
    },
  },
  {
    name: "Priorities",
    body: "Which goal wins when goals compete: the home, the children's education or retirement.",
    question: "“You can fully fund only one goal this year. Which one?”",
    visual: {
      kind: "bars",
      caption: "Goal priority when goals compete for the same rupee.",
      bars: [
        { label: "Children's education · 2032", value: 88 },
        { label: "Retirement · 2045", value: 70 },
        { label: "Bigger home · 2028", value: 45 },
        { label: "Travel fund", value: 20 },
      ],
    },
  },
  {
    name: "Decision style",
    body: "How they decide: alone or with family, on data or on trust, quickly or after reflection.",
    question: "“Before a big money decision, who do you talk to first?”",
    visual: {
      kind: "scales",
      caption: "Where this client sits on each decision trait.",
      scales: [
        { left: "Decides alone", right: "With family", value: 78 },
        { left: "Data", right: "Trust", value: 35 },
        { left: "Quick", right: "Reflective", value: 70 },
      ],
    },
  },
];

export const STEPS = [
  {
    title: "Send the assessment",
    body: "Your client completes a short behavioural questionnaire on their phone. It takes about 7 minutes.",
  },
  {
    title: "Get the profile",
    body: "PlanPrompt maps them to one of 16 financial archetypes and scores all four dimensions.",
  },
  {
    title: "Advise with context",
    body: "Use the talking points and flags in the profile when you recommend, review and rebalance.",
  },
] as const;

/** "Same score, different people" demo in the problem section. Illustrative clients only. */
export const SAME_SCORE_DEMO = {
  score: 62,
  clients: [
    {
      name: "Rahul, 36",
      archetype: "Opportunistic Strategist",
      traits: [
        { label: "Core value", value: "Building wealth quickly" },
        { label: "Top priority", value: "Starting a business in 3 years" },
        { label: "Decision style", value: "Fast, acts on peer tips" },
        { label: "If markets fall 10%", value: "Wants to buy more" },
      ],
      /** Which way they move when markets fall: drives the arrow in the demo */
      reaction: "up",
      advice: "Agree guardrails before adding equity.",
    },
    {
      name: "Fatima, 36",
      archetype: "Focused Guardian",
      traits: [
        { label: "Core value", value: "Security for her parents" },
        { label: "Top priority", value: "Parents' medical fund" },
        { label: "Decision style", value: "Slow, consults family" },
        { label: "If markets fall 10%", value: "Wants to sell everything" },
      ],
      reaction: "down",
      advice: "Build a safety buffer before growth assets.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Welcome picker: new visitors pick the card that sounds like them
// ---------------------------------------------------------------------------

/** Set when a visitor skips the picker, so it doesn't reappear on later visits. */
export const QUIZ_DISMISSED_COOKIE = "pp_quiz_dismissed";
