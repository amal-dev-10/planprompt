import type { Metadata } from "next";
import { NextSteps } from "@/components/site/cards";
import { PricingPlans } from "@/components/site/PricingPlans";
import { PageHero, SiteShell } from "@/components/site/SiteShell";
import { FEATURES, PLANS, PRICING_FAQS, PRICING_URL, REPORTS_LABEL, rupees } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "PlanPrompt plans for solo financial professionals, teams and large firms in India, from ₹1,299 a month.",
};

const cellClass = "border-t border-line px-4 py-4 text-center";
const rowHeadClass =
  "sticky left-0 z-10 w-32 min-w-32 border-t border-line bg-paper-soft px-4 py-4 text-left font-medium text-ink sm:w-52 sm:min-w-52";

const LIMIT_ROWS = [
  { label: "Users", key: "users" },
  { label: "Clients", key: "clients" },
  { label: "Assessments", key: "assessments" },
] as const;

export default function PricingPage() {
  return (
    <SiteShell current={PRICING_URL}>
      <PageHero eyebrow="Pricing" title="A plan for every stage of your practice.">
        Every plan includes PlanPrompt&apos;s core behavioural assessments, with reports for you and your client.
      </PageHero>

      <section className="bg-paper-soft py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <PricingPlans />
        </div>
      </section>

      <section id="compare" className="scroll-mt-32 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 id="compare-heading" className="font-heading text-3xl font-medium text-ink md:text-[42px]">
            Compare plans
          </h2>
          {/* Scrolls sideways on phones; the first column stays put. */}
          <div
            role="region"
            aria-labelledby="compare-heading"
            tabIndex={0}
            className="relative mt-8 overflow-x-auto rounded-2xl ring-1 ring-line"
          >
            <table className="w-full min-w-[52rem] border-separate border-spacing-0 text-[15px]">
              <thead>
                <tr className="bg-brand-deep text-white">
                  <th scope="col" className="sticky left-0 z-10 bg-brand-deep px-4 py-5 text-left font-semibold">
                    Plan
                  </th>
                  {PLANS.map((p) => (
                    <th key={p.id} scope="col" className="px-4 py-5 font-semibold">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className={rowHeadClass}>
                    Monthly price
                  </th>
                  {PLANS.map((p) => (
                    <td key={p.id} className={`${cellClass} font-semibold text-ink`}>
                      {p.monthly === null ? "Custom" : rupees(p.monthly)}
                    </td>
                  ))}
                </tr>
                {LIMIT_ROWS.map((row) => (
                  <tr key={row.key}>
                    <th scope="row" className={rowHeadClass}>
                      {row.label}
                    </th>
                    {PLANS.map((p) => (
                      <td key={p.id} className={cellClass}>
                        {p[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className={rowHeadClass}>
                    {REPORTS_LABEL}
                  </th>
                  {PLANS.map((p) => (
                    <td key={p.id} className={cellClass}>
                      <Included yes />
                    </td>
                  ))}
                </tr>
                {FEATURES.map((f) => (
                  <tr key={f.key}>
                    <th scope="row" className={rowHeadClass}>
                      {f.label}
                    </th>
                    {PLANS.map((p) => (
                      <td key={p.id} className={cellClass}>
                        <Included yes={p[f.key]} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-(--tier-tint) py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="font-heading text-3xl font-medium text-ink">Questions about pricing</h2>
          <div className="divide-y divide-line rounded-2xl bg-white ring-1 ring-line">
            {PRICING_FAQS.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                  {f.q}
                  <span aria-hidden="true" className="text-xl text-brand transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-ink-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <NextSteps
        items={[
          {
            eyebrow: "See it first",
            title: "Look at a sample report",
            body: "What a client receives, with notes on how a financial professional could use it.",
            href: "/sample-report",
            cta: "See the report",
          },
          {
            eyebrow: "How it works",
            title: "Four steps, from assessment to record",
            body: "From first meeting to a clear picture of how your client decides.",
            href: "/#how-it-works",
            cta: "See how it works",
          },
          {
            eyebrow: "Not sure which plan?",
            title: "Talk to our team",
            body: "Tell us about your practice and we'll help you choose.",
            href: "/get-started#talk",
            cta: "Get in touch",
          },
        ]}
      />
    </SiteShell>
  );
}

function Included({ yes }: { yes: boolean }) {
  return yes ? (
    <>
      <span aria-hidden="true" className="font-semibold text-brand">✓</span>
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <span aria-hidden="true" className="text-ink-muted">–</span>
      <span className="sr-only">Not included</span>
    </>
  );
}
