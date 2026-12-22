import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NextSteps } from "@/components/site/cards";
import { ResearchDownload } from "@/components/site/ResearchDownload";
import { SiteShell } from "@/components/site/SiteShell";
import { UPCOMING_EVENTS } from "@/lib/events";
import { getPaper, RESEARCH } from "@/lib/research";

// The whole page depends on the slug, and every slug is prerendered at build
// time (below), so allowing the navigation to block costs nothing.
export const instant = false;

export function generateStaticParams() {
  return RESEARCH.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/research/[slug]">): Promise<Metadata> {
  const paper = getPaper((await params).slug);
  if (!paper) return {};
  return { title: paper.title, description: paper.subtitle, openGraph: { title: paper.title, description: paper.subtitle } };
}

export default async function PaperPage({ params }: PageProps<"/research/[slug]">) {
  const paper = getPaper((await params).slug);
  if (!paper) notFound();

  const others = RESEARCH.filter((p) => p.slug !== paper.slug);
  const nextEvent = UPCOMING_EVENTS[0];

  return (
    <SiteShell current="/research">
      <section className="bg-paper-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:py-20 lg:grid-cols-[1.25fr_0.75fr]">
          <article>
            <Link href="/research" className="text-sm font-medium text-ink-muted transition hover:text-ink">
              ← All research
            </Link>
            <p className="enter mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">{paper.kind}</p>
            <h1 className="enter mt-3 font-heading text-4xl leading-[1.1] font-medium text-ink md:text-5xl" style={{ "--i": 1 } as React.CSSProperties}>
              {paper.title}
            </h1>
            <p className="enter mt-4 text-xl leading-relaxed text-ink-muted" style={{ "--i": 2 } as React.CSSProperties}>
              {paper.subtitle}
            </p>
            {/* Phones: the download form sits below the article, so offer a shortcut. */}
            <a
              href="#download"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-deep px-5 py-3 font-semibold text-white shadow-sm lg:hidden"
            >
              Download the full paper <span aria-hidden="true">↓</span>
            </a>

            <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-ink">
              {paper.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {paper.points && (
              <div className="mt-10 rounded-2xl bg-white p-6 ring-1 ring-line md:p-8">
                <h2 className="text-lg font-semibold text-ink">{paper.pointsHeading ?? "Key points"}</h2>
                <ul className="mt-4 space-y-3">
                  {paper.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-ink">
                      <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-gold-deep" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {paper.disclaimer && <p className="mt-8 text-xs leading-relaxed text-ink-muted">{paper.disclaimer}</p>}
          </article>

          <aside id="download" className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-white p-6 shadow-xl shadow-brand/10 ring-1 ring-line md:p-7">
              <ResearchDownload slug={paper.slug} title={paper.title} />
            </div>
          </aside>
        </div>
      </section>

      <NextSteps
        items={[
          ...others.slice(0, 1).map((p) => ({
            eyebrow: `More research · ${p.kind}`,
            title: p.title,
            body: p.subtitle,
            href: `/research/${p.slug}`,
            cta: "Read summary",
          })),
          ...(nextEvent
            ? [
                {
                  eyebrow: "Upcoming event",
                  title: nextEvent.title,
                  body: `${nextEvent.dateLabel} · ${nextEvent.location}`,
                  href: `/events/${nextEvent.slug}`,
                  cta: "Register",
                },
              ]
            : []),
          {
            eyebrow: "Put it into practice",
            title: "Bring this into your client meetings",
            body: "PlanPrompt turns this research into assessments your clients complete on their phones.",
            href: "/get-started",
            cta: "Get started",
          },
        ]}
      />
    </SiteShell>
  );
}
