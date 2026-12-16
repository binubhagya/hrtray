const GENERIC_ERROR = "Sorry, something went wrong. Please try again.";

/**
 * POST a form to one of the site's /api routes.
 * Resolves to null on success, otherwise to a message for the visitor (the server's, when it sent one).
 */
export async function submitForm(endpoint: string, data: object): Promise<string | null> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) return null;
    const body = (await res.json().catch(() => null)) as { error?: unknown } | null;
    return typeof body?.error === "string" && body.error ? body.error : GENERIC_ERROR;
  } catch {
    return GENERIC_ERROR;
  }
}
