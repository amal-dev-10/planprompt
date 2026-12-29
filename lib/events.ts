/**
 * Events and webinars. Each one gets a page at /events/<slug> with a
 * registration form.
 *
 * Entries with `sample: true` are only there so the pages can be reviewed, and
 * show a "Sample" badge. Replace them with real events before launch.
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
  /** For "Add to calendar" on upcoming events: local IST start and end, "YYYY-MM-DDTHH:mm" */
  start?: string;
  end?: string;
  overview: string[];
  agenda: string[];
  speakers: { name: string; role: string }[];
  /** For past events: link to a recording, if there is one */
  recordingUrl?: string;
  takeaways?: string[];
  /** A question from the audience, and how we answered it */
  audienceQuestion?: { question: string; answer: string[] };
  /** In public/. The first one is also the picture on the event's card. */
  photos?: { src: string; alt: string; width: number; height: number }[];
  /** Closing thank-you note */
  thanks?: string[];
};

const mumbai = (name: string, alt: string, width = 378, height = 417) => ({
  src: `/events/mumbai-launch/${name}.jpg`,
  alt,
  width,
  height,
});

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
      "A practical session for Indian financial professionals and distributors on what a risk score misses, and how a behavioural view of each client changes the first meeting, the review and the conversation after a market fall.",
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
      "A small-group roundtable for practising financial professionals on joint decisions, intergenerational goals and how to surface them early.",
    ],
    agenda: ["Welcome and introductions", "Roundtable discussion", "Practical tools you can use next week", "Networking"],
    speakers: [{ name: "Speaker to be confirmed", role: "PlanPrompt" }],
  },
  {
    slug: "mumbai-launch",
    status: "past",
    sample: false,
    format: "In person",
    title: "PlanPrompt launches in Mumbai",
    summary: "A packed gathering of Mutual Fund Distributors, and the start of a conversation about how we understand investors.",
    dateLabel: "Mon 30 Nov 2026",
    timeLabel: "Evening",
    location: "Zaika Crave Restaurant, Club Aquaria, Mumbai",
    overview: [
      "Mumbai, what an incredible beginning for PlanPrompt! 30 November 2026 was more than a product launch. It was the beginning of an important conversation about transforming how we understand investors.",
      "We were delighted to introduce PlanPrompt to a packed gathering of Mutual Fund Distributors (MFDs) at Zaika Crave Restaurant, Club Aquaria, Mumbai.",
    ],
    agenda: [],
    speakers: [],
    audienceQuestion: {
      question:
        "How do we approach investor behaviour in India, where joint families and family-owned businesses often have multiple decision-makers involved in significant investments?",
      answer: [
        "In India, investment decisions are frequently family decisions. Different members bring different aspirations, risk perceptions and financial priorities. Understanding these perspectives, identifying key influencers and facilitating meaningful family conversations becomes essential.",
        "Behavioural insights can help advisers navigate these dynamics more effectively. This is where behavioural finance can add a new dimension to financial advice.",
      ],
    },
    photos: [
      mumbai("audience", "A full room of distributors listening to a talk at the Mumbai launch", 420, 190),
      mumbai("team", "Five members of the launch group standing together and smiling", 418, 180),
      mumbai("speaker-1", "A speaker in a navy blazer raising one hand while talking to the room"),
      mumbai("speaker-2", "A speaker in a maroon jacket presenting beside the lectern"),
      mumbai("speaker-3", "A speaker in glasses and a dark suit smiling at the lectern"),
      mumbai("speaker-4", "A speaker in a white shirt holding a microphone with both hands"),
      mumbai("handshake", "Two guests shaking hands in front of a PlanPrompt banner"),
      mumbai("panel", "Three people at the front of the room, one gesturing while speaking"),
    ],
    thanks: [
      "A special thank you to Stuart Erskine and Paul Resnik, Co-founders of PlanPrompt, for their vision and commitment, and to Ritesh Sheth, whose support and efforts were instrumental in making this Mumbai launch happen.",
      "Thank you to our speakers, partners, participants and the entire team for making the evening memorable. Mumbai is just the beginning!",
    ],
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
