import { LandingPage } from "@/components/landing/LandingPage";
import { GENERAL } from "@/lib/tiers";

// Visitors with a remembered tier never reach this page: proxy.ts rewrites `/`
// to their `/for/<tier>` page. Everyone else gets the general version.
export default function Home() {
  return <LandingPage content={GENERAL} />;
}
