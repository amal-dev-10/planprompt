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

import type { Animal } from "@/components/Brand";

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
  /** Its animal, from the brand guidelines */
  icon: Animal;
};

export type TierGroup = {
  slug: TierSlug;
  /** Singular, e.g. "Planner" */
  name: string;
  /** Plural, e.g. "Planners" */
  plural: string;
  tagline: string;
  /** Family colour, from the brand guidelines */
  card: "gold" | "orchid" | "white" | "heather";
  /** Welcome picker card: first-person line, a short description and an animal */
  pick: { line: string; detail: string; icon: Animal };
  archetypes: Archetype[];
};

export const TIER_GROUPS: TierGroup[] = [
  {
    slug: "planners",
    name: "Planner",
    plural: "Planners",
    tagline: "Steady, structured, protective of what they built.",
    card: "gold",
    pick: { line: "I always have a plan.", detail: "Structure, process and records you can stand behind.", icon: "elephant" },
    archetypes: [
      { name: "Conservative Planner", icon: "turtle" },
      { name: "Thoughtful Planner", icon: "deer" },
      { name: "Resilient Planner", icon: "bison" },
      { name: "Focused Guardian", icon: "bull" },
      { name: "Independent Traditionalist", icon: "elephant" },
    ],
  },
  {
    slug: "adventurers",
    name: "Adventurer",
    plural: "Adventurers",
    tagline: "Open to opportunity and calculated risk.",
    card: "orchid",
    pick: { line: "I spot it before anyone else.", detail: "Opportunities, conviction and moving fast.", icon: "eagle" },
    archetypes: [
      { name: "Adventurous Independent", icon: "eagle" },
      { name: "Confident Explorer", icon: "horse" },
      { name: "Opportunistic Strategist", icon: "peacock" },
      { name: "Calculated Innovator", icon: "parrot" },
      { name: "Strategic Idealist", icon: "lion" },
    ],
  },
  {
    slug: "collaborators",
    name: "Collaborator",
    plural: "Collaborators",
    tagline: "Decide with the people they trust.",
    card: "white",
    pick: { line: "I really listen to my clients.", detail: "Trust, family and values-led advice.", icon: "swan" },
    archetypes: [
      { name: "Trusting Collaborator", icon: "cow" },
      { name: "Adventurous Collaborator", icon: "swan" },
      { name: "Socially Responsible Investor", icon: "lotus" },
    ],
  },
  {
    slug: "analysts",
    name: "Analyst",
    plural: "Analysts",
    tagline: "Evidence first. Every choice questioned.",
    card: "heather",
    pick: { line: "I check the numbers myself.", detail: "Evidence, method and clear reasoning.", icon: "owl" },
    archetypes: [
      { name: "Balanced Skeptic", icon: "owl" },
      { name: "Analytical Pragmatist", icon: "monkey" },
      { name: "Cautious Researcher", icon: "ant" },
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
export type HeroVisual = "challenge" | "data" | "file" | "signal" | "family";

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
    eyebrow?: string;
    /** On the general page, "\n" marks the line break: its intro animates line by line. */
    headline: string;
    /** Optional larger line between the headline and the paragraph */
    lead?: string;
    sub: string;
    primaryCta: string;
    /** Where the main button goes. Defaults to SIGNUP_URL. */
    primaryHref?: string;
    secondaryCta: string;
    secondaryHref: string;
    note: string;
    /** Optional line of proof with a photo, linking to the About page */
    proof?: { text: string; photo: string };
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
  /** Only on the tier pages; the general page leaves it out. */
  forYou?: {
    eyebrow: string;
    heading: string;
    intro: string;
    points: { title: string; body: string }[];
  };
  cta: { heading: string; sub: string; button: string };
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Placeholder for demos: shown with a "Sample quote" label. */
  sample?: boolean;
};

/**
 * The first one is real, from the brand guidelines, and opens the slideshow.
 * TODO before launch: replace every `sample` entry with a real, named testimonial, or delete it.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "PlanPrompt transformed our client reviews into more meaningful conversations. Clients became more engaged, relationships stronger, and conversations moved far beyond markets alone.",
    name: "Ravi Kumar Achar",
    role: "Director, WUDStreet",
  },
  {
    quote: "I walk into first meetings knowing what matters to the client, not just how much risk they can take.",
    name: "Sample Name",
    role: "Mutual Fund Distributor, Mumbai",
    sample: true,
  },
  {
    quote: "When markets dipped, I already knew who needed a call and who needed the numbers.",
    name: "Sample Name",
    role: "Registered Investment Adviser, Bengaluru",
    sample: true,
  },
  {
    quote: "Couples see where they agree and where they differ. Our joint reviews are calmer and much more useful.",
    name: "Sample Name",
    role: "Wealth Manager, Kochi",
    sample: true,
  },
];

export const GENERAL: PageContent = {
  slug: null,
  layout: ["problem", "dimensions", "howItWorks", "archetypes", "testimonial"],
  heroVisual: "challenge",
  meta: {
    title: "PlanPrompt — Behavioural finance for Indian financial professionals",
    description:
      "Understand the person behind the risk score — before you recommend a single product.",
  },
  theme: {
    accent: "#4a1a6b",
    accentInk: "#7b3fa0",
    tint: "#f0e6f5",
    heroBg: "#4a1a6b",
    heroFg: "#ffffff",
    heroMuted: "#dfd3e6",
    heroBtnBg: "#ffffff",
    heroBtnFg: "#4a1a6b",
    heroPattern: "glow",
  },
  hero: {
    headline: "Behavioural finance\nfor Indian financial\nprofessionals",
    lead: "Understand the person behind the risk score — before you recommend a single product.",
    sub: "Most advice starts with a risk number. PlanPrompt gives Indian financial professionals a structured behavioural view of each client's risk, values, priorities and decision style first — so every recommendation starts with real understanding, not just a score.",
    primaryCta: "See a sample report",
    primaryHref: "/sample-report",
    secondaryCta: "Discover your financial personality",
    secondaryHref: QUIZ_URL,
    note: "Built for RIAs, MFDs and wealth managers in India",
    proof: { text: "Co-created by Paul Resnik, co-founder of FinaMetrica", photo: "/team/paul-resnik.jpg" },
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
  cta: {
    heading: "Start every recommendation with real understanding.",
    sub: "Set up your account and send your first client assessment today.",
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
      title: "For Planner financial professionals",
      description:
        "A structured, repeatable behavioural profile for every client, built for Indian financial professionals who plan before they act.",
    },
    theme: {
      accent: "#4a1a6b",
      accentInk: "#6b4f0a",
      tint: "#f4ecdc",
      heroBg: "#f4ecdc",
      heroFg: "#1c201f",
      heroMuted: "#5e5a63",
      heroBtnBg: "#4a1a6b",
      heroBtnFg: "#ffffff",
      heroPattern: "none",
    },
    hero: {
      eyebrow: "For Planner financial professionals",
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
      heading: "Structure for Indian financial professionals who plan before they act",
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
      title: "For Adventurer financial professionals",
      description:
        "Know which clients are ready for a bolder idea and how to pitch it, in minutes.",
    },
    theme: {
      accent: "#7b3fa0",
      accentInk: "#7b3fa0",
      tint: "#f0e6f5",
      heroBg: "#4a1a6b",
      heroFg: "#ffffff",
      heroMuted: "#dfd3e6",
      heroBtnBg: "#ffffff",
      heroBtnFg: "#4a1a6b",
      heroPattern: "glow",
    },
    hero: {
      eyebrow: "For Adventurer financial professionals",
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
          title: "Stand out from score-only financial professionals",
          body: "Offer prospects a behavioural review that no one else in their circle has given them.",
        },
      ],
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
      title: "For Collaborator financial professionals",
      description:
        "A shared, structured view of what each client and family values, so decisions are made together.",
    },
    theme: {
      accent: "#4a1a6b",
      accentInk: "#7b3fa0",
      tint: "#f8f4fa",
      heroBg: "#f8f4fa",
      heroFg: "#1c201f",
      heroMuted: "#5e5a63",
      heroBtnBg: "#4a1a6b",
      heroBtnFg: "#ffffff",
      heroPattern: "none",
    },
    hero: {
      eyebrow: "For Collaborator financial professionals",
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
      decisionStyle: "Together, relies on financial professional",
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
      title: "For Analyst financial professionals",
      description:
        "A transparent, four-dimension behavioural method with a clear breakdown of every client result.",
    },
    theme: {
      accent: "#4a1a6b",
      accentInk: "#4a1a6b",
      tint: "#f0e6f5",
      heroBg: "#dfd3e6",
      heroFg: "#1c201f",
      heroMuted: "#4a4550",
      heroBtnBg: "#4a1a6b",
      heroBtnFg: "#ffffff",
      heroPattern: "grid",
    },
    hero: {
      eyebrow: "For Analyst financial professionals",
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
    body: "Share a link by WhatsApp or email. Your client completes it on their own phone, in minutes.",
  },
  {
    title: "Get the profile",
    body: "Risk level, financial personality and priorities land in your dashboard.",
  },
  {
    title: "Have a better meeting",
    body: "Walk in already understanding your client. The advice feels personal, not generic.",
  },
  {
    title: "Keep a clear assessment record",
    body: "Assessments are dated, stored and available for reporting, supporting your suitability and client documentation processes.",
  },
] as const;

/** "Same score, different people" demo in the problem section. Illustrative clients only. */
export const SAME_SCORE_DEMO = {
  score: 62,
  clients: [
    {
      name: "Rahul",
      age: 36,
      archetype: "Opportunistic Strategist",
      traits: [
        { label: "Core value", value: "Building wealth quickly" },
        { label: "Top priority", value: "Starting a business in 3 years" },
        { label: "Decision style", value: "Fast, acts on peer tips" },
        { label: "If markets fall 20%", value: "Wants to buy more" },
      ],
      /** Which way they move when markets fall: drives the arrow in the demo */
      reaction: "up",
      advice: "Agree guardrails before adding equity.",
    },
    {
      name: "Rohith",
      age: 36,
      archetype: "Focused Guardian",
      traits: [
        { label: "Core value", value: "Security for his parents" },
        { label: "Top priority", value: "Parents' medical fund" },
        { label: "Decision style", value: "Slow, consults family" },
        { label: "If markets fall 20%", value: "Wants to sell everything" },
      ],
      reaction: "down",
      advice: "Build a safety buffer before growth assets.",
    },
  ],
} as const;

/**
 * The scroll story under the demo: the market falls 20%, then the two SAME_SCORE_DEMO
 * clients go opposite ways. Made-up numbers. Client values are the share of their money
 * in shares; market values are an index, with the start at 100.
 */
export const MARKET_FALL_GRAPH = {
  title: "One market fall. Two opposite reactions.",
  subtitle: "Share of each client's money held in shares",
  points: ["Before", "−1 mo", "Fall", "+1 mo", "+3 mo", "+6 mo"],
  /** Position in `points` where the market falls. Up to here the two clients are the same. */
  fall: 2,
  market: [100, 104, 83, 85, 90, 97],
  /** Scroll steps, and the last point each one draws. */
  phases: [
    { label: "Steady state", upTo: 1 },
    { label: "Market falls", upTo: 2 },
    { label: "The split", upTo: 4 },
    { label: "6 months later", upTo: 5 },
  ],
  crash: { title: "Market falls 20%", body: "Sensex drops from 72k to 58k" },
  /** Same order as SAME_SCORE_DEMO.clients, which holds their type, value, priority and style. */
  series: [
    {
      name: "Rahul",
      values: [60, 60, 55, 61, 71, 75],
      split: { title: "Rahul sees opportunity", body: "Peers are talking bargains, so he acts fast" },
      end: { title: "Rahul: 75% in shares", body: "Acted early, now waiting", note: "Risk: may over-concentrate without guardrails" },
      /** Shown on each dot, from the fall onward */
      why: ["Sees a bargain, not a loss.", "Hears peers are buying and buys too.", "Keeps adding, with his business in mind.", "Acted early, now waiting."],
    },
    {
      name: "Rohith",
      values: [60, 60, 55, 30, 0, 0],
      split: { title: "Rohith's family says sell", body: "Talking it over confirms the fear, so he moves to FDs" },
      end: { title: "Rohith: 0% in shares", body: "Still fully out after 6 months", note: "Misses the recovery entirely" },
      why: ["Worries about his parents' medical fund.", "Talks to family and starts selling.", "Has moved everything to FDs.", "Still fully out. Misses the recovery."],
    },
  ],
} as const;

/** The guess-first card in the general hero. Uses the two SAME_SCORE_DEMO clients. */
export const HERO_CHALLENGE = {
  question: "If markets fall 20% today, who wants to sell everything?",
  prompt: "Same age. Same risk score. Pick one.",
  right: "You got it, but not from the score.",
  wrong: "It's Rohith. The score couldn't tell you.",
  next: "See what the score missed",
} as const;

// ---------------------------------------------------------------------------
// Welcome picker: new visitors pick the card that sounds like them
// ---------------------------------------------------------------------------

/** Set when a visitor skips the picker, so it doesn't reappear on later visits. */
export const QUIZ_DISMISSED_COOKIE = "pp_quiz_dismissed";
