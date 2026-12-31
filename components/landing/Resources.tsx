import Link from "next/link";

const LINKS = [
  { href: "/research", title: "Our research", body: "Guides and papers on behavioural finance, risk and the future of advice.", cta: "Go to research" },
  { href: "/events", title: "Our events", body: "Webinars and events for financial professionals.", cta: "Go to events" },
];

/** "Research & events" strip near the end of every landing page. */
export function Resources() {
  return (
    <section id="research" className="scroll-mt-32 bg-paper-soft py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--tier-accent-ink)">Research &amp; events</p>
        <h2 className="mt-3 font-heading text-3xl leading-tight font-medium text-ink md:text-[42px]">Learn with us.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="group rounded-2xl bg-white p-7 ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:ring-brand">
              <h3 className="text-xl font-semibold text-ink">{l.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{l.body}</p>
              <p className="mt-4 font-semibold text-brand">{l.cta} →</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
