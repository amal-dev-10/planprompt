"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ANNUAL_DISCOUNT_PERCENT,
  annualTotal,
  type Billing,
  FEATURES,
  type Plan,
  PLAN_GROUPS,
  PLANS,
  REPORTS_LABEL,
  rupees,
} from "@/lib/pricing";

const OPTIONS: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual" },
];

/** Monthly/annual switch, the four self-serve plans, and Enterprise underneath. */
export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const enterprise = PLANS.find((p) => p.monthly === null);

  return (
    <div>
      <fieldset className="mx-auto w-fit">
        <legend className="sr-only">Billing period</legend>
        <div className="flex rounded-full bg-white p-1 shadow-sm ring-1 ring-line">
          {OPTIONS.map((o) => (
            <label
              key={o.value}
              className="flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-ink-muted transition has-checked:bg-brand-deep has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
            >
              <input
                type="radio"
                name="billing"
                value={o.value}
                checked={billing === o.value}
                onChange={() => setBilling(o.value)}
                className="sr-only"
              />
              {o.label}
              {o.value === "annual" && (
                <span className="rounded-full bg-gold-tint px-2 py-0.5 text-xs text-gold-ink">
                  Save {ANNUAL_DISCOUNT_PERCENT}%
                </span>
              )}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 grid gap-10 xl:grid-cols-2 xl:gap-5">
        {PLAN_GROUPS.map((group) => (
          <section key={group.title} aria-label={group.title} className="flex flex-col">
            <h2 className="font-heading text-2xl font-medium text-ink">{group.title}</h2>
            <div className="mt-4 grid flex-1 gap-5 sm:grid-cols-2">
              {group.ids.map((id) => {
                const plan = PLANS.find((p) => p.id === id);
                return plan && <PlanCard key={id} plan={plan} billing={billing} />;
              })}
            </div>
          </section>
        ))}
      </div>

      {enterprise && <EnterpriseBand plan={enterprise} />}
    </div>
  );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const monthly = plan.monthly ?? 0;
  const yearly = annualTotal(monthly);
  const annual = billing === "annual";
  return (
    <div className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-line transition duration-300 hover:shadow-xl hover:shadow-brand/10 hover:ring-brand/30">
      <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
      <p className="mt-1 text-sm leading-relaxed text-ink-muted xl:min-h-12">{plan.line}</p>
      <div className="mt-4" aria-live="polite">
        <p className="flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="font-heading text-4xl font-medium text-ink">{rupees(annual ? yearly : monthly)}</span>
          <span className="text-sm text-ink-muted">/ {annual ? "year" : "month"}</span>
        </p>
        <p className={`mt-1 text-sm ${annual ? "font-medium text-brand" : "text-ink-muted"}`}>
          {annual ? `Save ${rupees(monthly * 12 - yearly)} a year` : "Billed monthly"}
        </p>
      </div>
      <dl className="mt-5 space-y-2 border-t border-line pt-5 text-[15px]">
        {[
          ["Users", plan.users],
          ["Clients", plan.clients],
          ["Assessments", plan.assessments],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3">
            <dt className="text-ink-muted">{label}</dt>
            <dd className="font-semibold text-ink">{value}</dd>
          </div>
        ))}
      </dl>
      <FeatureList plan={plan} className="mt-5 mb-7 space-y-2 text-[15px]" />
      <a
        href={plan.href}
        className="mt-auto rounded-lg border border-brand-deep/40 px-4 py-3 text-center font-semibold text-brand-deep transition duration-300 hover:border-brand-deep hover:bg-brand-deep hover:text-white"
      >
        {plan.cta}
      </a>
    </div>
  );
}

function EnterpriseBand({ plan }: { plan: Plan }) {
  return (
    <section
      aria-label={plan.name}
      className="mt-10 grid gap-8 rounded-2xl bg-brand-deep p-7 text-white md:p-9 lg:grid-cols-[1fr_1fr_auto] lg:items-center xl:mt-5"
    >
      <div>
        <h2 className="font-heading text-3xl font-medium">{plan.name}</h2>
        <p className="mt-2 leading-relaxed text-heather">{plan.line}</p>
        <p className="mt-4 font-semibold">Custom pricing</p>
      </div>
      <div>
        <p className="font-medium">Unlimited users and clients, custom assessments</p>
        <FeatureList plan={plan} className="mt-3 space-y-2 text-[15px] text-heather" tick="text-heather" />
      </div>
      <Link
        href={plan.href}
        className="rounded-lg bg-white px-6 py-3.5 text-center font-semibold whitespace-nowrap text-brand-deep transition duration-300 hover:-translate-y-0.5 hover:bg-lavender"
      >
        {plan.cta}
      </Link>
    </section>
  );
}

/** What's included, ticks only. The table further down shows what isn't. */
function FeatureList({ plan, className, tick = "text-brand" }: { plan: Plan; className: string; tick?: string }) {
  const included = [REPORTS_LABEL, ...FEATURES.filter((f) => plan[f.key]).map((f) => f.label)];
  return (
    <ul className={className}>
      {included.map((label) => (
        <li key={label} className="flex gap-2.5">
          <span aria-hidden="true" className={tick}>✓</span>
          {label}
        </li>
      ))}
    </ul>
  );
}
