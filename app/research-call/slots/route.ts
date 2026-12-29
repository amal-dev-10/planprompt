import { connection } from "next/server";
import { getAvailability } from "@/lib/researchCalls";

/** The free research-call times, read live by the booking form. */
export async function GET() {
  await connection();
  const availability = await getAvailability();
  return Response.json(availability, { headers: { "cache-control": "no-store" } });
}
