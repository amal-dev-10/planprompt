import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getPaper, READER_COOKIE } from "@/lib/research";

/**
 * Serves a research PDF to visitors who have filled in the download form.
 * Anyone else is sent back to the paper's page to fill it in.
 * PDFs live in content/research/, outside public/, so they can't be fetched directly.
 */
export async function GET(request: Request, ctx: RouteContext<"/research/[slug]/download">) {
  const { slug } = await ctx.params;
  const paper = getPaper(slug);
  if (!paper) return new NextResponse("Not found", { status: 404 });

  const hasFilledForm = (await cookies()).get(READER_COOKIE)?.value === "1";
  if (!hasFilledForm) {
    return NextResponse.redirect(new URL(`/research/${slug}#download`, request.url));
  }

  let file: Buffer;
  try {
    file = await readFile(path.join(process.cwd(), "content", "research", paper.file));
  } catch {
    return new NextResponse("This paper is being updated. Please try again later.", { status: 404 });
  }

  return new NextResponse(new Uint8Array(file), {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="PlanPrompt - ${paper.title.replace(/[^\w &-]/g, "")}.pdf"`,
      "cache-control": "private, no-store",
    },
  });
}
