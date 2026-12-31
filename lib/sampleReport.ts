import type { Animal } from "@/components/Brand";
/**
 * The sample client report shown at /sample-report and previewed on the landing page.
 *
 * `score`, `about` and `meaning` are the wording of the Wealth Dharma sample report.
 * `adviser` notes are not part of the client's report: they're website copy that
 * shows an adviser how each result could be used.
 */

export const LEVELS = ["Low", "Moderate", "High"] as const;
export type Level = (typeof LEVELS)[number];

export type ReportTrait = {
  name: string;
  about: string;
  score: Level;
  meaning: string;
  adviser: string;
};

export type ReportSection = {
  id: string;
  title: string;
  intro?: string;
  traits: ReportTrait[];
};

export const SAMPLE_REPORT = {
  title: "Wealth Dharma – Personal Financial Profile Report",
  client: "Kriti Singh",
  adviserName: "Rahul Sharma",
  date: "16 Sept 2026",
  greeting: [
    "Thank you for taking the time to complete our Survey.",
    "This personalised report is designed to help you understand your financial personality, investment comfort, and money behaviours that shape your money decisions - blending modern insights with traditional values. It can be used to provoke discussion with your family and financial adviser so that you make the most suitable financial decisions and plans.",
  ],
  personality: {
    name: "The Independent Traditionalist",
    symbol: "Elephant – Ganesha's Symbol",
    icon: "elephant" as Animal,
    blessing: "With strength and dignity, you protect what truly matters.",
    description:
      "You prefer managing your money quietly and independently, relying on familiar, stable forms of wealth that feel trustworthy. You're cautious about seeking advice and tend to trust your judgment. You plan steadily but don't overanalyse, keeping things simple and safe, which is ideal for building long-term stability.",
    adviser:
      "Expect a private, self-reliant client. Explain your reasoning, leave room to think, and don't push for a decision in the first meeting.",
  },
  sections: [
    {
      id: "traits",
      title: "Financial Personality Trait Interpretations",
      traits: [
        {
          name: "Financial Innovativeness",
          about: "This trait reflects openness to new financial ideas and strategies.",
          score: "Low",
          meaning:
            "People with this result often prefer safe and familiar investments such as Fixed Deposits (FDs), gold, or real estate. Established options may feel more reliable than unfamiliar financial products or technologies.",
          adviser: "Start from what they already hold. Introduce one new idea at a time, and compare it with an FD or gold.",
        },
        {
          name: "Financial Diligence",
          about: "This trait reflects discipline and organisation in financial planning.",
          score: "Low",
          meaning:
            "People with this result may sometimes prefer flexibility rather than structured financial routines, which can occasionally make long-term planning more difficult.",
          adviser: "Keep the plan simple and automate what you can, so it doesn't depend on routine.",
        },
        {
          name: "Financial Social Engagement",
          about: "This trait reflects interest in discussing finances and learning through social interaction.",
          score: "Low",
          meaning: "People with this result often prefer to manage financial decisions privately and independently.",
          adviser: "Choose one-to-one conversations over group sessions. Ask before including family members.",
        },
        {
          name: "Financial Trust & Collaboration",
          about: "This trait reflects comfort in trusting others with financial decisions.",
          score: "Low",
          meaning:
            "People with this result often prefer to make independent decisions and may carefully verify information before accepting advice.",
          adviser: "Share sources and costs up front. Being easy to check is how you earn trust here.",
        },
        {
          name: "Financial Sensitivity",
          about: "This trait reflects emotional responses to financial uncertainty.",
          score: "High",
          meaning:
            "People with this result may experience stronger emotional reactions during financial uncertainty. Clear plans and reassurance can help maintain confidence.",
          adviser: "Agree what you'll both do in a market fall before one happens, and call early when it does.",
        },
      ],
    },
    {
      id: "habits",
      title: "Your Financial Habits & Resilience",
      intro:
        "This section helps you understand how your money habits, planning style, and emotional responses shape your long-term financial confidence and stability. How we think and feel affects how we save, spend, and invest.",
      traits: [
        {
          name: "Present Bias",
          about:
            "This trait reflects how a person manages the pull between enjoying life today and securing their future. It shows whether they tend to focus more on short-term comforts or long-term stability, such as saving for family goals, retirement, or emergencies.",
          score: "High",
          meaning:
            "People with this result may sometimes prioritise present needs over future plans. Finding ways to balance today's enjoyment with future security can be helpful.",
          adviser: "Make the future concrete: name the goal, the year and the amount. Leave room for spending today.",
        },
        {
          name: "Planning Orientation",
          about:
            "This trait reflects how much a person values preparing in advance and thinking carefully about their future financial needs. It shows their habit of planning ahead, whether it's for children's education, retirement, or other long-term goals.",
          score: "Low",
          meaning:
            "People with this result may sometimes handle money matters as they arise rather than planning far ahead. Adding a little more structure can bring greater peace of mind and financial control.",
          adviser: "Plan in short steps with fixed review dates, rather than presenting a 20-year plan at once.",
        },
        {
          name: "Saving Discipline",
          about:
            "This trait reflects how regularly and sincerely a person sets aside money for the future. It shows their ability to stay committed to saving, whether for family needs, life goals, or unexpected situations.",
          score: "Moderate",
          meaning:
            "People with this result are usually making an effort to save, though consistency may vary. Small improvements in routine can strengthen this habit over time.",
          adviser: "The intent is there. Discuss whether a regular, automatic contribution would help with consistency.",
        },
        {
          name: "Financial Stress",
          about:
            "This trait shows how calmly or anxiously a person tends to feel when thinking about money matters. This shows how emotionally secure or worried they feel about their finances, including their income, regular bills, savings, and other money duties.",
          score: "Low",
          meaning:
            "People with this result often feel calm and steady when managing financial matters. This stability can support thoughtful decisions during financial ups and downs.",
          adviser: "Calm day to day, but sensitive to uncertainty. Don't read today's calm as comfort with volatility.",
        },
        {
          name: "Impulsivity",
          about:
            "This trait reflects how likely a person is to act quickly on financial decisions, especially in the moment, without always pausing to reflect. It helps us understand whether someone prefers to respond instantly to spending opportunities or takes time to consider the longer-term impact.",
          score: "Low",
          meaning:
            "People with this result often take time to reflect before making financial decisions. This thoughtful approach can help reduce unnecessary risks.",
          adviser: "Send material ahead of the meeting. Urgency will work against you.",
        },
        {
          name: "Credit Reliance",
          about:
            "This trait shows how often a person depends on credit or loans to manage daily or monthly expenses. It helps us understand their comfort with borrowing, whether for convenience, cash flow, or necessity.",
          score: "High",
          meaning:
            "People with this result may rely on credit at times to manage everyday expenses. Strengthening budgeting or cash-flow planning may help reduce financial pressure.",
          adviser: "Look at cash flow and existing loans before discussing new investments.",
        },
      ],
    },
  ] satisfies ReportSection[],
  /** Closing section: what an adviser would take into the next meeting. */
  takeaways: [
    { title: "Start with cash flow", body: "High credit reliance and high present bias come before any product conversation." },
    { title: "Earn trust with evidence", body: "Low trust and low impulsivity: share sources, send papers early and allow time." },
    { title: "Prepare for the next market fall", body: "High sensitivity means a plan for bad weeks matters as much as the portfolio." },
  ],
} as const;

export const SAMPLE_REPORT_URL = "/sample-report";
