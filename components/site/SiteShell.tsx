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
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -top-32 right-[-10%] size-[460px] rounded-full bg-violet-500/30 blur-3xl" />
        <div className="animate-drift absolute -bottom-40 left-[-8%] size-[380px] rounded-full bg-amber-500/15 blur-3xl [animation-delay:-6s]" />
      </div>
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <p className="enter text-xs font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
        <h1 className="enter mt-4 max-w-3xl font-serif text-4xl leading-[1.1] font-semibold md:text-5xl" style={{ "--i": 1 } as React.CSSProperties}>
          {title}
        </h1>
        {children && (
          <div className="enter mt-5 max-w-2xl text-lg leading-relaxed text-[#cbc4e8]" style={{ "--i": 2 } as React.CSSProperties}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
