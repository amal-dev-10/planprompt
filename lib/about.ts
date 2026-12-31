/**
 * Founders, team and company story, shown at /about-us; the founders also appear
 * on the landing page. Founder bios, quotes and dates are the wording published on planprompt.ai.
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

export type TeamMember = {
  name: string;
  role: string;
  /** Square photo under /public. Shown at 96px, so 200px or larger looks sharp. */
  photo: string;
  /** Not shown on the team cards. */
  bio?: string;
};

export const TEAM: TeamMember[] = [
  {
    name: "Preethy Uthup",
    role: "Senior Strategic Adviser · India Partnerships & Market Development",
    photo: "/team/preethy-uthup.jpg",
    bio: "Deep experience across private banking, wealth management and strategic relationship development, with senior roles at ICICI Bank and Entrust Family Office. At PlanPrompt, Preethy leads strategic partnerships in India, early pilot adoption and go-to-market execution, shaping intermediary engagement, distribution strategy and capital introductions.",
  },
  {
    name: "Vanshika Uttam",
    role: "Growth Operations Lead · Founder's Office",
    photo: "/team/vanshika-uttam.jpg",
    bio: "Vanshika leads go-to-market execution at PlanPrompt, building adviser outreach from the ground up to connect with RIAs and MFDs. She manages and executes the full adviser relationship, often the first person an adviser speaks with and the one they continue to turn to well after onboarding. Operating from the Founder's Office, she supports partnerships, marketing initiatives and cross-functional coordination across the entire business.",
  },
  {
    name: "Esther Nivedita",
    role: "Head of Product",
    photo: "/team/esther-nivedita.jpg",
    bio: "Esther leads product at PlanPrompt, building AI products and tools that combine behavioural finance, psychometrics and hyper-personalised insights to help advisers understand their clients and grow their practice. With a background in product management, full-stack engineering and business strategy across fintech, data intelligence and agentic AI systems, she brings a cross-disciplinary perspective that drives business and product outcomes.",
  },
  {
    name: "Vera Naumovich",
    role: "Lead Developer",
    photo: "/team/vera-naumovich.jpg",
  },
  {
    name: "Dr Sebastian Kürten",
    role: "Technical Consultant",
    photo: "/team/sebastian-kurten.jpg",
    bio: "Assistant Professor at Utrecht University. Expert in computational social science, behavioural statistics and risk analytics.",
  },
  {
    name: "Dr Camilo A. Cárdenas-Hurtado",
    role: "Statistical Consultant",
    photo: "/team/camilo-cardenas-hurtado.jpg",
    bio: "LSE-trained statistician specialising in psychometrics and latent-variable modelling. Ensures academic rigour, validity and transparency across all PlanPrompt models.",
  },
  {
    name: "CA Siddhi Baralawala",
    role: "Training Coordination & MFD Support",
    photo: "/team/siddhi-baralawala.jpg",
    bio: "Siddhi coordinates training at PlanPrompt and supports MFDs as they bring the platform into their practice. The role spans organising training sessions, answering day-to-day questions and helping distributors use PlanPrompt with confidence in their client conversations.",
  },
  {
    name: "Aditya Sule",
    role: "Client Onboarding & Relationship Manager",
    photo: "/team/aditya-sule.jpg",
    bio: "Aditya guides new clients through onboarding at PlanPrompt and stays in touch as their needs develop, helping them get set up and make the most of the platform. Aditya brings two years of experience in B2B sales, with expertise in brand management and communication marketing.",
  },
];

export const STORY = [
  {
    title: "The pattern",
    body: "After decades designing and refining risk-profiling systems around the world, our founders, Paul Resnik and Stuart Erskine, noticed a pattern that never changed: financial professionals were measuring numbers instead of understanding people.",
  },
  {
    title: "The gap",
    body: "In India, financial decisions are deeply shaped by emotion, family, and culture, yet most advisory tools were created elsewhere, centred mainly on compliance.",
  },
  {
    title: "The response",
    body: "PlanPrompt was built to change that, making behavioural insight practical for everyday conversations between Indian financial professionals and their clients.",
  },
];

/** From planprompt.ai. */
export const PURPOSE = [
  {
    title: "Mission",
    body: "To support clearer and more practical financial conversations by combining behavioural science, structured discovery and technology.",
  },
  {
    title: "Vision",
    body: "A future where financial professionals can better understand client priorities, communication styles and financial decision-making across the Indian market.",
  },
];

export const VALUES = [
  { title: "Client understanding", body: "We believe better financial conversations begin with understanding each client's goals, concerns and priorities." },
  { title: "Professional trust", body: "We believe long-term professional relationships are built through consistency, transparency and clear communication." },
  { title: "Practical insight", body: "We aim to make behavioural insight more practical and usable within everyday professional workflows." },
  { title: "Integrity", body: "We do what is right, even when it is difficult. Integrity means courage: acting in clients' best interests, staying true to our word, and aligned with regulation." },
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
