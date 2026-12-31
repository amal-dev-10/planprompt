import type { Metadata } from "next";
import { PolicyPage } from "@/components/site/PolicyPage";

export const metadata: Metadata = { title: "AI Policy" };

export default function AiPolicyPage() {
  return <PolicyPage slug="ai-policy" />;
}
