/**
 * Research papers. Each one has a public summary page at /research/<slug>.
 * The full paper downloads only after the visitor fills in the short form.
 *
 * To add a paper: put the PDF in content/research/ (not public/, so it can't be
 * fetched directly) and add an entry below with that file name.
 */

export type ResearchPaper = {
  slug: string;
  /** Short label on the card, e.g. "Guide" or "Paper" */
  kind: "Paper" | "Guide" | "Perspective";
  title: string;
  subtitle: string;
  /** Opening paragraphs on the summary page */
  intro: string[];
  /** Heading for the bullet list, e.g. "Key insights" */
  pointsHeading?: string;
  points?: string[];
  /** Small print under the summary */
  disclaimer?: string;
  /** Who it's written for, shown on the card */
  audience: string;
  /** File name in content/research/ */
  file: string;
  /** Book colour on the research shelf (white text sits on it) */
  color: string;
  /** Shorter title for the book spine, if the full one is too long */
  spineTitle?: string;
};

export const RESEARCH: ResearchPaper[] = [
  {
    slug: "india-risk-return-guide",
    kind: "Guide",
    title: "India Risk & Return Guide",
    subtitle: "Framing investment expectations using data, behaviour and SEBI risk levels",
    intro: [
      "This guide helps Indian financial intermediaries explain investment risk and return in ways clients can realistically understand and emotionally tolerate.",
      "It combines Indian market data (2005–2024), behavioural science and SEBI risk levels to support clearer conversations about volatility, drawdowns and long-term outcomes.",
      "The guide is designed for professional use by Registered Investment Advisers, Mutual Fund Distributors and institutional partners.",
    ],
    pointsHeading: "What this guide helps you do",
    points: [
      "Set realistic long-term return expectations using Indian data.",
      "Explain volatility and drawdowns in human, time-based terms.",
      "Link SEBI risk levels to investor comfort zones.",
      "Reduce panic and reactive selling during market falls.",
      "Strengthen suitability and compliance conversations.",
    ],
    disclaimer:
      "This guide is educational and illustrative. It does not constitute investment advice, a forecast or a product recommendation. Past performance does not guarantee future results. All data are drawn from credible Indian and global sources including NSE, RBI, SEBI and Raju (2025).",
    audience: "RIAs, MFDs and institutions",
    file: "india-risk-return-guide.pdf",
    color: "#4a1a6b",
    spineTitle: "India Risk & Return",
  },
  {
    slug: "cultural-variations-financial-behaviour",
    kind: "Paper",
    title: "Cultural Variations in Financial Behaviour",
    subtitle: "Why Indian investors experience risk, trust and advice differently",
    intro: [
      "This paper explores how cultural context shapes financial behaviour, risk perception, trust and decision-making, with a specific focus on India.",
      "Drawing on behavioural science, cross-cultural psychology and financial practice, it explains why models and assumptions developed in Western markets often fail to translate cleanly into Indian advisory contexts.",
      "It is intended for financial professionals, distributors, platform designers and institutions seeking to build advice processes that are culturally aligned, behaviourally realistic and regulator-aware.",
    ],
    pointsHeading: "Key insights",
    points: [
      "Indian investors prioritise capital protection, family obligation and long-term security.",
      "Risk is experienced emotionally and socially, not just numerically.",
      "Trust is built through explanation quality, consistency and perceived care.",
      "Western profiling tools require cultural adaptation to remain valid in India.",
      "Behavioural suitability improves when advice reflects family context and lived experience.",
    ],
    audience: "financial professionals, distributors, platforms and institutions",
    file: "cultural-variations-financial-behaviour.pdf",
    color: "#947231",
    spineTitle: "Cultural Variations",
  },
  {
    slug: "tokenisation-future-of-advice",
    kind: "Perspective",
    title: "Tokenisation and the Future of Advice",
    subtitle: "What tokenisation could change for wealth platforms and advisers in India",
    intro: [
      "Tokenisation has the potential to reshape how portfolios are built, owned, distributed and reported, but adoption will depend on trust, suitability and behavioural readiness.",
      "This perspective piece outlines what tokenisation could change for wealth platforms and financial professionals in India, and the behavioural safeguards needed to protect clients as infrastructure evolves.",
    ],
    audience: "platforms, institutions and financial professionals",
    file: "tokenisation-future-of-advice.pdf",
    color: "#7b3fa0",
    spineTitle: "Tokenisation & Advice",
  },
];

export function getPaper(slug: string): ResearchPaper | undefined {
  return RESEARCH.find((p) => p.slug === slug);
}

/** Cookie set once a visitor has filled in the download form, so later downloads skip it. */
export const READER_COOKIE = "pp_reader";
