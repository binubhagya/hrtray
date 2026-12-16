import { NextResponse } from "next/server";
import { strapiCreate, StrapiError } from "@/lib/strapi";
import { HONEYPOT_FIELD, type Result } from "@/lib/validation";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/**
 * Submissions per client IP in the current window. In memory, so it is per server instance and resets on restart:
 * enough to stop a single script flooding Strapi. Behind several instances, move this to a shared store (e.g. Redis).
 */
const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  if (hits.size > 10_000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "unknown";
}

interface Options<T> {
  /** Strapi collection the entry is created in, e.g. "contact-submissions". */
  collection: string;
  validate: (input: unknown) => Result<T>;
  /** Shown to the visitor when the entry cannot be saved. */
  failureMessage: string;
}

/** Shared POST handler for the site's forms: spam checks, server-side validation, then save to Strapi. */
export async function handleFormSubmission<T extends object>(request: Request, { collection, validate, failureMessage }: Options<T>) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;

  // Pretend success so bots get no signal, but save nothing.
  if (body && typeof body[HONEYPOT_FIELD] === "string" && body[HONEYPOT_FIELD] !== "") return NextResponse.json({ ok: true });

  if (rateLimited(`${collection}:${clientIp(request)}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }

  const result = validate(body);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

  try {
    await strapiCreate(collection, result.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`Saving ${collection} failed:`, err instanceof Error ? err.message : err);
    // Strapi's own validation (e.g. its stricter email check) rejected the data: that is the visitor's to fix.
    if (err instanceof StrapiError && err.status === 400) {
      return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
    }
    return NextResponse.json({ error: failureMessage }, { status: 502 });
  }
}
