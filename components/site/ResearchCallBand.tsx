import { RESEARCH_CALL } from "@/lib/site";
import { OpenResearchCall } from "./ResearchCallDialog";

/** A slim invitation to book a research call. The button opens the pop-up; nothing opens by itself. */
export function ResearchCallBand({ from, heading }: { from: string; heading?: string }) {
  return (
    <div
      data-reveal
      className="flex flex-col gap-5 rounded-2xl bg-brand-deep px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Research call · {RESEARCH_CALL.duration}</p>
        <p className="mt-1.5 font-serif text-xl font-semibold sm:text-2xl">
          {heading ?? "Share your perspective in a one-to-one research call."}
        </p>
        <p className="mt-1 text-sm text-[#cbc4e8]">For MFDs and RIAs. A conversation, not a sales call.</p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-4">
        <OpenResearchCall
          from={from}
          className="rounded-lg bg-gold px-5 py-3 font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
        >
          Book a research call
        </OpenResearchCall>
        <a href="/research-call" className="text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline">
          Learn more
        </a>
      </div>
    </div>
  );
}
