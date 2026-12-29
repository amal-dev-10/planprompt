/**
 * Founders and company story, shown at /about-us and in the landing page's
 * founders section. Bios, quotes and dates are the wording published on planprompt.ai.
 */

export type Founder = {
  name: string;
  role: string;
  initials: string;
  /** Path under /public, e.g. "/team/paul-resnik.jpg". Initials show until it's set. */
  photo?: string;
  bio: string;
  quote: string;
};

export const FOUNDERS: Founder[] = [
  {
    name: "Paul Resnik",
    role: "Co-founder",
    initials: "PR",
    photo: "/team/paul-resnik.jpg",
    bio: "Co-creator of FinaMetrica and a pioneer in behavioural finance. Brings over 50 years of insight to tools that put people before products and help financial professionals understand clients beyond numbers.",
    quote:
      "For decades, I helped advisers measure risk. PlanPrompt helps them understand the person behind the risk score.",
  },
  {
    name: "Stuart Erskine",
    role: "Co-founder & CEO",
    initials: "SE",
    photo: "/team/stuart-erskine.jpg",
    bio: "Behavioural economist and fintech innovator with over 25 years' experience. Designs behavioural and technology systems intended to support better conversations between financial professionals and clients.",
    quote:
      "We turn behavioural research and adviser experience into practical tools you can use in real client conversations.",
  },
];

export const STORY = [
  {
    title: "The pattern",
    body: "After decades designing and refining risk-profiling systems around the world, Paul Resnik and Stuart Erskine noticed a pattern that never changed: financial professionals were measuring numbers instead of understanding people.",
  },
  {
    title: "The gap",
    body: "In India, financial decisions are deeply shaped by emotion, family, and culture — yet most advisory tools were created elsewhere, centred mainly on compliance.",
  },
  {
    title: "The response",
    body: "PlanPrompt was built to change that, making behavioural insight practical for everyday conversations between Indian financial professionals and their clients.",
  },
];

export const TIMELINE = [
  { year: "1994", title: "FinaMetrica", body: "Risk-profiling tools co-founded by Paul Resnik, used widely by financial professionals." },
  { year: "2020", title: "FinaMetrica acquired", body: "FinaMetrica joined Morningstar." },
  { year: "2024", title: "PlanPrompt", body: "A separate, independent business: Paul's experience, applied for Indian financial professionals." },
];

/** Must appear wherever FinaMetrica or Morningstar is mentioned. */
export const INDEPENDENCE_NOTE =
  "PlanPrompt is an independent business and product. References to FinaMetrica and Morningstar describe Paul Resnik's professional background and do not imply any endorsement of PlanPrompt by Morningstar.";

export const ABOUT_URL = "/about-us";
