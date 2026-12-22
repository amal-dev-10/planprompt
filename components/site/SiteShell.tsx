import { Header } from "@/components/landing/Header";
import { themeVars } from "@/components/landing/LandingPage";
import { RevealObserver } from "@/components/landing/motion";
import { Footer } from "@/components/landing/Sections";
import { GENERAL } from "@/lib/tiers";
import { ResearchCallDialog } from "./ResearchCallDialog";

/**
 * Frame for the pages outside the landing page (Research, Events, Get Started).
 * They use the general PlanPrompt colours, whatever adviser type the visitor picked.
 */
export function SiteShell({ current, children }: { current?: string; children: React.ReactNode }) {
  return (
    <div style={themeVars(GENERAL.theme)} className="flex flex-1 flex-col">
      <Header current={current} />
      <main className="flex-1">{children}</main>
      <Footer />
      <RevealObserver />
      <ResearchCallDialog />
    </div>
  );
}

/** Page heading band used at the top of each section page. */
export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-deep text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="enter text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
        <h1 className="enter mt-4 max-w-3xl font-heading text-4xl leading-[1.1] font-medium md:text-5xl" style={{ "--i": 1 } as React.CSSProperties}>
          {title}
        </h1>
        {children && (
          <div className="enter mt-5 max-w-2xl text-lg leading-relaxed text-heather" style={{ "--i": 2 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
