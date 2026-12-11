import Link from "next/link";
import { StickyHeader } from "./motion";
import { OpenPickerButton } from "./TypePicker";
import { TypeMenu } from "./TypeMenu";
import { SIGNUP_URL, type TierSlug } from "@/lib/tiers";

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

const NAV = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#for-you", label: "Why PlanPrompt" },
  { href: "#archetypes", label: "Archetypes" },
];

export function Header({ active }: { active: TierSlug | null }) {
  return (
    <StickyHeader>
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-5 sm:gap-6">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[15px] text-ink-muted transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-(--tier-accent) after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
        {active && <TypeMenu active={active} />}
        {!active && (
          <OpenPickerButton className="group flex items-center gap-2 rounded-lg px-2 py-2.5 text-sm font-semibold text-brand transition hover:bg-lavender sm:px-3">
            <span className="relative hidden size-2 sm:flex">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            <span>
              Personalise<span className="hidden sm:inline"> this page</span>
            </span>
          </OpenPickerButton>
        )}
        <a
          href={SIGNUP_URL}
          className="rounded-lg bg-(--tier-accent) px-3 py-2.5 whitespace-nowrap sm:px-5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md hover:brightness-110"
        >
          Get started
        </a>
        </div>
      </div>
    </StickyHeader>
  );
}
