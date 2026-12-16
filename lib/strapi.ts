/** Server-side Strapi REST client. Only import from Server Components, route handlers and sitemap/robots. */

const BASE = process.env.STRAPI_URL?.replace(/\/$/, "") ?? "";
const TOKEN = process.env.STRAPI_API_TOKEN ?? "";

/** Seconds before cached CMS responses are re-fetched (the webhook at /api/revalidate refreshes sooner). */
export const CMS_REVALIDATE_SECONDS = 60;

/** A slow or hung Strapi must not stall page renders or form submissions. */
const TIMEOUT_MS = 5000;

export const isStrapiConfigured = BASE !== "";

export interface StrapiList<T> {
  data: T[];
}

/** A failed Strapi call. `status` is the HTTP status Strapi answered with (0 when it never answered). */
export class StrapiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "StrapiError";
  }
}

/** Turn a Strapi media URL (relative for the local upload provider) into an absolute one. */
export function mediaUrl(url: string | undefined | null): string | null {
  if (!url) return null;
  return url.startsWith("http") ? url : `${BASE}${url}`;
}

async function request(label: string, url: string, init: RequestInit & { next?: { revalidate: number } }): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch (err) {
    const reason = err instanceof Error && err.name === "TimeoutError" ? `timed out after ${TIMEOUT_MS}ms` : String(err);
    throw new StrapiError(`Strapi ${label} unreachable: ${reason}`, 0);
  }
  if (!res.ok) {
    // Strapi answers errors as { error: { status, name, message, details } }.
    const body = (await res.json().catch(() => null)) as { error?: { message?: string } } | null;
    throw new StrapiError(`Strapi ${label} responded ${res.status}${body?.error?.message ? `: ${body.error.message}` : ""}`, res.status);
  }
  return res;
}

/** GET a Strapi REST path. Throws a StrapiError when Strapi is unconfigured/unreachable or answers with an error. */
export async function strapiGet<T>(path: string, query: Record<string, string> = {}): Promise<T> {
  if (!BASE) throw new StrapiError("STRAPI_URL is not set", 0);
  const qs = new URLSearchParams(query).toString();
  const res = await request(path, `${BASE}/api/${path}${qs ? `?${qs}` : ""}`, {
    headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined,
    next: { revalidate: CMS_REVALIDATE_SECONDS },
  });
  return (await res.json()) as T;
}

/** POST a new entry to a Strapi collection (needs STRAPI_API_TOKEN with `create` permission). */
export async function strapiCreate(collection: string, data: object): Promise<void> {
  if (!BASE) throw new StrapiError("STRAPI_URL is not set", 0);
  // The public role cannot create form entries, so a missing token would only surface as an opaque 401/403.
  if (!TOKEN) throw new StrapiError("STRAPI_API_TOKEN is not set", 0);
  await request(`create ${collection}`, `${BASE}/api/${collection}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ data }),
    cache: "no-store",
  });
}
