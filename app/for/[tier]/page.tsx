import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/LandingPage";
import { TIERS, TIER_SLUGS, isTierSlug } from "@/lib/tiers";

// The whole page depends on the tier, so there is no tier-independent shell to
// share across links. Tier links are full page loads (see Header/Archetypes),
// and each tier page is still prerendered, so allowing it to block costs nothing.
export const instant = false;

// All four tier pages are prerendered at build time.
export function generateStaticParams() {
  return TIER_SLUGS.map((tier) => ({ tier }));
}

export async function generateMetadata({
  params,
}: PageProps<"/for/[tier]">): Promise<Metadata> {
  const { tier } = await params;
  if (!isTierSlug(tier)) return {};
  const { title, description } = TIERS[tier].meta;
  return { title, description, openGraph: { title, description } };
}

export default async function TierPage({ params }: PageProps<"/for/[tier]">) {
  const { tier } = await params;
  if (!isTierSlug(tier)) notFound();
  return <LandingPage content={TIERS[tier]} />;
}
