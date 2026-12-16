import type { BaseSyntheticEvent } from "react";
import { HONEYPOT_FIELD } from "@/lib/validation";

/** Off-screen field that people never see or reach by keyboard; bots that fill every input reveal themselves. */
export function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" }}>
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** The honeypot's value from a submit event, as `{ website: "..." }` ready to spread into the request body. */
export function honeypotValue(event?: BaseSyntheticEvent): Record<string, string> {
  const form = event?.target;
  const value = form instanceof HTMLFormElement ? new FormData(form).get(HONEYPOT_FIELD) : null;
  return { [HONEYPOT_FIELD]: typeof value === "string" ? value : "" };
}
