/**
 * Events and webinars. Each one gets a page at /events/<slug> with a
 * registration form.
 *
 * The entries below are SAMPLES so the pages can be reviewed. Replace them with
 * real events (and set `sample: false`) before launch. Pages show a "Sample"
 * badge on anything still marked as a sample.
 */

export type EventFormat = "Webinar" | "In person" | "Workshop";

export type PlanPromptEvent = {
  slug: string;
  status: "upcoming" | "past";
  sample: boolean;
  format: EventFormat;
  title: string;
  summary: string;
  /** Shown as-is, e.g. "Thu 22 Jan 2027" */
  dateLabel: string;
  /** e.g. "4:00–5:00 pm IST" */
  timeLabel: string;
  /** "Online (Zoom)" or a city / venue */
  location: string;
  /** For "Add to calendar": local IST start and end, "YYYY-MM-DDTHH:mm" */
  start: string;
  end: string;
  overview: string[];
  agenda: string[];
  speakers: { name: string; role: string }[];
  /** For past events: link to a recording, if there is one */
  recordingUrl?: string;
  takeaways?: string[];
};

export const EVENTS: PlanPromptEvent[] = [
  {
    slug: "behaviour-behind-the-risk-score",
    status: "upcoming",
    sample: true,
    format: "Webinar",
    title: "The behaviour behind the risk score",
    summary: "Why two clients with the same risk score react differently, and how to prepare for it.",
    dateLabel: "Thu 21 Jan 2027",
    timeLabel: "4:00–5:00 pm IST",
    location: "Online",
    start: "2027-01-21T16:00",
    end: "2027-01-21T17:00",
    overview: [
      "A practical session for advisers and distributors on what a risk score misses, and how a behavioural view of each client changes the first meeting, the review and the conversation after a market fall.",
    ],
    agenda: [
      "What a stated risk score does and doesn't tell you",
      "Four behavioural dimensions: risk, values, priorities, decision style",
      "Case walk-through: same score, different clients",
      "Q&A",
    ],
    speakers: [{ name: "Speaker to be confirmed", role: "PlanPrompt" }],
  },
  {
    slug: "family-priorities-in-indian-advice",
    status: "upcoming",
    sample: true,
    format: "In person",
    title: "Family priorities in Indian advice",
    summary: "A roundtable on advising households where decisions are made together.",
    dateLabel: "Sat 13 Feb 2027",
    timeLabel: "10:30 am–1:00 pm IST",
    location: "Mumbai",
    start: "2027-02-13T10:30",
    end: "2027-02-13T13:00",
    overview: [
      "A small-group roundtable for practising advisers on joint decisions, intergenerational goals and how to surface them early.",
    ],
    agenda: ["Welcome and introductions", "Roundtable discussion", "Practical tools you can use next week", "Networking"],
    speakers: [{ name: "Speaker to be confirmed", role: "PlanPrompt" }],
  },
  {
    slug: "suitability-records-that-hold-up",
    status: "past",
    sample: true,
    format: "Webinar",
    title: "Suitability records that hold up",
    summary: "Documenting the basis of advice in a way clients and regulators can follow.",
    dateLabel: "Thu 10 Dec 2026",
    timeLabel: "4:00–5:00 pm IST",
    location: "Online",
    start: "2026-12-10T16:00",
    end: "2026-12-10T17:00",
    overview: ["How structured, dated assessments support suitability documentation."],
    agenda: [],
    speakers: [{ name: "Speaker to be confirmed", role: "PlanPrompt" }],
    takeaways: [
      "Record what was explored, not just the final risk level.",
      "Date every assessment and revisit it at review time.",
    ],
  },
];

export const UPCOMING_EVENTS = EVENTS.filter((e) => e.status === "upcoming");
export const PAST_EVENTS = EVENTS.filter((e) => e.status === "past");

export function getEvent(slug: string): PlanPromptEvent | undefined {
  return EVENTS.find((e) => e.slug === slug);
}
