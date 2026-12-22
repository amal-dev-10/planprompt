import Link from "next/link";
import { StickyHeader } from "./motion";
import { OpenPickerButton } from "./TypePicker";
import { TypeMenu } from "./TypeMenu";
import { SIGNUP_URL, type TierSlug } from "@/lib/tiers";
import { NAV } from "@/lib/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="PlanPrompt home">
      <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true">
        <circle cx="5" cy="5" r="4" fill="#8b5cf6" />
        <path d="M2 16 L28 2 L32 8 L6 22 Z" fill="#1d1640" />
        <path d="M2 26 L28 12 L32 18 L6 32 Z" fill="#1d1640" />
        <circle cx="28" cy="27" r="3" fill="#8b5cf6" />
      </svg>
      <span className="leading-none">
        <span className="block text-[15px] font-medium text-brand">Plan</span>
        <span className="block text-lg font-bold -mt-0.5 text-ink">Prompt</span>
      </span>
    </Link>
  );
}

const linkClass =
  "relative whitespace-nowrap text-[15px] text-ink-muted transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-(--tier-accent) after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 aria-[current=page]:text-ink aria-[current=page]:after:scale-x-100";

/**
 * `active`: the visitor's adviser type on landing pages (null on the general page).
 * Leave it out on the other pages (Research, Events, Get Started): the
 * personalise button only makes sense on the landing page.
 * `current`: the nav link to mark as the current section.
 */
export function Header({ active, current }: { active?: TierSlug | null; current?: string }) {
  const onLanding = active !== undefined;
  return (
    <StickyHeader>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-5 sm:gap-6">
        <Logo />
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main">
          {NAV.map((item) =>
            item.href.startsWith("/#") ? (
              // On the landing page, jump within the page instead of reloading it.
              <a key={item.href} href={onLanding ? item.href.slice(1) : item.href} className={linkClass}>
                {item.label}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current === item.href ? "page" : undefined}
                className={linkClass}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          {active && <TypeMenu active={active} />}
          {active === null && (
            <OpenPickerButton className="group flex items-center gap-2 rounded-lg px-2 py-2.5 text-sm font-semibold text-brand transition hover:bg-lavender sm:px-3">
              <span className="relative hidden size-2 sm:flex">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-gold" />
              </span>
              <span>
                Personalise<span className="hidden xl:inline"> this page</span>
              </span>
            </OpenPickerButton>
          )}
          <Link
            href={SIGNUP_URL}
            className="rounded-lg bg-(--tier-accent) px-3 py-2.5 whitespace-nowrap sm:px-5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md hover:brightness-110"
          >
            Get started
          </Link>
        </div>
      </div>
      {/* Phones: the main links sit in a scrollable row under the logo. */}
      <nav aria-label="Main (mobile)" className="flex gap-5 overflow-x-auto border-t border-line px-5 py-2 text-sm lg:hidden">
        {NAV.map((item) => (
          <a
            key={item.href}
            href={onLanding && item.href.startsWith("/#") ? item.href.slice(1) : item.href}
            aria-current={current === item.href ? "page" : undefined}
            className="whitespace-nowrap text-ink-muted aria-[current=page]:font-semibold aria-[current=page]:text-ink"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </StickyHeader>
  );
}
