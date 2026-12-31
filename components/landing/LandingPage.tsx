import type { CSSProperties } from "react";
import type { PageContent, SectionKey } from "@/lib/tiers";
import { Archetypes } from "./Archetypes";
import { BenefitsSection } from "./BenefitsSection";
import { FoundersSection } from "./FoundersSection";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { RevealObserver } from "./motion";
import { ResearchCallDialog } from "@/components/site/ResearchCallDialog";
import { Resources } from "./Resources";
import { SampleReportPreview } from "./SampleReportPreview";
import { Showcase } from "./Showcase";
import { TimelineSection } from "./TimelineSection";
import { TrustSection } from "./TrustSection";
import { TypePicker } from "./TypePicker";
import {
  Cta,
  Dimensions,
  Faq,
  Footer,
  ForYou,
  HowItWorks,
  Problem,
  Testimonials,
} from "./Sections";

/** CSS variables for a page's colour theme, applied on the page wrapper. */
export function themeVars(t: PageContent["theme"]) {
  return {
    "--tier-accent": t.accent,
    "--tier-accent-ink": t.accentInk,
    "--tier-tint": t.tint,
    "--hero-bg": t.heroBg,
    "--hero-fg": t.heroFg,
    "--hero-muted": t.heroMuted,
    "--hero-btn-bg": t.heroBtnBg,
    "--hero-btn-fg": t.heroBtnFg,
  } as CSSProperties;
}

/**
 * The one landing page layout. `content` (general or per-tier) decides the
 * copy, the colours, the hero visual and which sections appear in what order.
 */
export function LandingPage({ content }: { content: PageContent }) {
  return (
    <div style={themeVars(content.theme)} className="flex flex-1 flex-col">
      <Header active={content.slug} />
      <main className="flex-1">
        <Hero content={content} />
        {content.layout.map((key) => (
          <Section key={key} name={key} content={content} />
        ))}
        <SampleReportPreview />
        <FoundersSection />
        <TimelineSection />
        <BenefitsSection />
        <TrustSection />
        <Testimonials />
        <Resources />
        <Faq />
        <Cta content={content} />
      </main>
      <Footer />
      <RevealObserver />
      <ResearchCallDialog />
      {/* Visitors with a known tier never see the general page, so the picker only lives here. */}
      {content.slug === null && <TypePicker />}
    </div>
  );
}

function Section({ name, content }: { name: SectionKey; content: PageContent }) {
  switch (name) {
    case "showcase":
      return <Showcase content={content} />;
    case "problem":
      return <Problem />;
    case "forYou":
      return <ForYou content={content} />;
    case "dimensions":
      return <Dimensions />;
    case "howItWorks":
      return <HowItWorks />;
    case "archetypes":
      return <Archetypes active={content.slug} />;
  }
}
