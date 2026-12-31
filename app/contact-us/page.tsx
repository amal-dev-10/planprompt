import type { Metadata } from "next";
import { PageHero, SiteShell } from "@/components/site/SiteShell";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Get in touch with the PlanPrompt team.",
};

const OPTIONS = [
  { title: "Email us", body: "For questions about PlanPrompt, your account or our policies.", href: "mailto:contact@planprompt.ai", cta: "contact@planprompt.ai" },
  { title: "Book a Discovery Call", body: "Tell us about your practice and how you work with clients.", href: "/get-started#talk", cta: "Talk to our team" },
  { title: "Book a research call", body: "A one-to-one conversation to share your experience with clients.", href: "/research-call", cta: "Choose a time" },
];

export default function ContactPage() {
  return (
    <SiteShell current="/contact-us">
      <PageHero eyebrow="Contact us" title="Talk to the PlanPrompt team." />
      <section className="bg-paper-soft py-14 md:py-20">
        <ul className="mx-auto grid max-w-6xl gap-5 px-5 md:grid-cols-3">
          {OPTIONS.map((o) => (
            <li key={o.title} className="flex flex-col rounded-2xl bg-white p-7 ring-1 ring-line">
              <h2 className="text-xl font-semibold text-ink">{o.title}</h2>
              <p className="mt-2 flex-1 leading-relaxed text-ink-muted">{o.body}</p>
              <a href={o.href} className="mt-5 font-semibold break-words text-brand hover:underline">
                {o.cta} →
              </a>
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
