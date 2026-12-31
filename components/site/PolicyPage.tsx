import { createElement, type ReactNode } from "react";
import { POLICIES, type PolicyNode, type PolicySlug } from "@/lib/policies";
import { PageHero, SiteShell } from "./SiteShell";

const CLASSES: Record<string, string> = {
  section: "mt-10 first:mt-0",
  h2: "font-heading text-2xl font-medium text-ink",
  h3: "mt-5 text-lg font-semibold text-ink",
  p: "mt-3",
  ul: "mt-3 list-disc space-y-1.5 pl-6",
  strong: "font-semibold text-ink",
  div: "pl-4",
};

function render(node: PolicyNode, key: number): ReactNode {
  if (typeof node === "string") return node;
  const [tag, ...children] = node as [string, ...PolicyNode[]];
  return createElement(tag, { key, className: CLASSES[tag] }, ...children.map(render));
}

export function PolicyPage({ slug }: { slug: PolicySlug }) {
  const { title, body } = POLICIES[slug];
  return (
    <SiteShell>
      <PageHero eyebrow="Legal" title={title} />
      <div className="mx-auto max-w-3xl px-5 py-14 leading-relaxed text-ink-muted md:py-20">
        {body.map(render)}
      </div>
    </SiteShell>
  );
}
