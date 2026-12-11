import { NextResponse, type NextRequest } from "next/server";
import { TIER_COOKIE, isTierSlug } from "@/lib/tiers";

const ONE_YEAR = 60 * 60 * 24 * 365;

/**
 * Tier personalisation.
 *
 * - `/for/<tier>`: remember the tier in a cookie (quiz results and tile clicks land here).
 * - `/`: if a tier is remembered, serve that tier's page at the same URL.
 * - `/?tier=reset`: forget the tier and show the general page (add `&quiz=1` to open the type picker).
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.startsWith("/for/")) {
    const tier = pathname.split("/")[2];
    const response = NextResponse.next();
    // Don't let a link prefetch overwrite the visitor's tier.
    const isPrefetch =
      request.headers.has("next-router-prefetch") ||
      request.headers.get("purpose") === "prefetch";
    if (isTierSlug(tier) && !isPrefetch) {
      response.cookies.set(TIER_COOKIE, tier, {
        path: "/",
        maxAge: ONE_YEAR,
        sameSite: "lax",
      });
    }
    return response;
  }

  // pathname === "/"
  if (searchParams.get("tier") === "reset") {
    // Keep ?quiz so "Change my type" lands on the general page with the picker open.
    const target = new URL("/", request.url);
    if (searchParams.has("quiz")) target.searchParams.set("quiz", "1");
    const response = NextResponse.redirect(target);
    response.cookies.delete(TIER_COOKIE);
    return response;
  }

  const remembered = request.cookies.get(TIER_COOKIE)?.value;
  if (isTierSlug(remembered)) {
    return NextResponse.rewrite(new URL(`/for/${remembered}`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/for/:tier"],
};
