import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

/** Constant-time comparison; hashing first makes both sides the same length. */
function secretMatches(given: string | null, expected: string): boolean {
  if (!given) return false;
  const digest = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(digest(given), digest(expected));
}

/**
 * Strapi webhook target (Settings → Webhooks): POST /api/revalidate with header `x-revalidate-secret`.
 * Clears the cached pages so published edits appear immediately instead of after the 60s cache window.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || !secretMatches(request.headers.get("x-revalidate-secret"), secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ revalidated: true });
}
