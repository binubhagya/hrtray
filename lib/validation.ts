import { basicPlan } from "@/lib/content";
import type { ContactFormValues, TrialFormValues } from "@/types";

/** Name of the hidden field the form dialogs render for bots to fill in. People never see it, so a value means spam. */
export const HONEYPOT_FIELD = "website";

export type Result<T> = { ok: true; data: T } | { ok: false; error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Server-side re-validation of the contact form (mirrors the rules in ContactDialog). */
export function validateContact(input: unknown): Result<ContactFormValues> {
  const o = (input ?? {}) as Record<string, unknown>;
  const data = { name: str(o.name, 120), email: str(o.email, 200), mobile: str(o.mobile, 40), description: str(o.description, 1000) };
  const digits = data.mobile.replace(/\D/g, "");
  if (data.name.length < 2) return { ok: false, error: "Invalid name" };
  if (!EMAIL.test(data.email)) return { ok: false, error: "Invalid email" };
  if (!/^[+()\d\s-]+$/.test(data.mobile) || digits.length < 7 || digits.length > 15) return { ok: false, error: "Invalid mobile number" };
  if (data.description.length < 10) return { ok: false, error: "Description too short" };
  return { ok: true, data };
}

/** Options of the trial dialog's team-size select; the server accepts nothing else. */
export const TEAM_SIZES = ["1–10", "11–50", "51–200", "200+"] as const;

/** Plans a trial can be started for (the pricing section's plan names). */
const PLANS: readonly string[] = [basicPlan.name];

export function validateTrial(input: unknown): Result<TrialFormValues & { plan?: string }> {
  const o = (input ?? {}) as Record<string, unknown>;
  const email = str(o.email, 200);
  if (!EMAIL.test(email)) return { ok: false, error: "Invalid email" };
  const teamSize = str(o.teamSize, 20);
  if (!(TEAM_SIZES as readonly string[]).includes(teamSize)) return { ok: false, error: "Invalid team size" };
  const plan = str(o.plan, 60);
  if (plan && !PLANS.includes(plan)) return { ok: false, error: "Invalid plan" };
  return { ok: true, data: { email, teamSize, ...(plan ? { plan } : {}) } };
}
