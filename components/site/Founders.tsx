import Image from "next/image";
import type { Founder, TeamMember } from "@/lib/about";

/** Photo when there is one, otherwise the founder's initials. */
export function Portrait({ founder, className = "" }: { founder: Founder; className?: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-2xl bg-brand-deep ${className}`}>
      {founder.photo ? (
        <Image src={founder.photo} alt={founder.name} fill sizes="(max-width: 640px) 50vw, 240px" className="object-cover" />
      ) : (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center font-heading text-4xl font-medium text-gold">
          {founder.initials}
        </span>
      )}
    </div>
  );
}

/** A founder in full: portrait, bio and their own words. */
export function FounderProfile({ founder }: { founder: Founder }) {
  return (
    <article className="grid gap-6 py-12 sm:grid-cols-[11rem_1fr] sm:gap-10 lg:grid-cols-[15rem_1fr]">
      <Portrait founder={founder} className="size-36 sm:size-44 lg:size-60" />
      <div className="max-w-2xl">
        <h3 className="font-heading text-2xl font-medium text-ink md:text-3xl">{founder.name}</h3>
        <p className="mt-1 font-medium text-(--tier-accent-ink)">{founder.role}</p>
        <p className="mt-4 text-lg leading-relaxed text-ink-muted">{founder.bio}</p>
        <blockquote className="mt-6 border-l-2 border-gold-deep pl-5 font-heading text-xl leading-snug text-ink">
          “{founder.quote}”
        </blockquote>
      </div>
    </article>
  );
}

/** A team member: round photo, role and short bio, centred in a card. */
export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="h-full rounded-2xl bg-white px-7 py-9 text-center ring-1 ring-line transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/10 hover:ring-brand">
      <Image data-reveal src={member.photo} alt="" width={96} height={96} className="mx-auto size-24 rounded-full object-cover" />
      <h3 className="mt-5 font-heading text-xl font-medium text-ink">{member.name}</h3>
      <p className="mt-1 text-sm font-medium text-balance text-(--tier-accent-ink)">{member.role}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">{member.bio}</p>
    </article>
  );
}
