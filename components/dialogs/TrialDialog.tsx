"use client";

import { useRef, type BaseSyntheticEvent } from "react";
import { useForm } from "react-hook-form";
import { Honeypot, honeypotValue } from "./Honeypot";
import { submitForm } from "./submitForm";
import { useDialogSync } from "./useDialogSync";
import { TEAM_SIZES } from "@/lib/validation";
import type { TrialFormValues } from "@/types";

interface TrialDialogProps {
  open: boolean;
  plan?: string;
  onClose: () => void;
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
}

/** "Start your free trial" dialog. Leads are saved to Strapi ("Trial Leads") via app/api/trial. */
export function TrialDialog({ open, plan, onClose, onSuccess, onError }: TrialDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useDialogSync(ref, open);
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<TrialFormValues>({
    defaultValues: { email: "", teamSize: TEAM_SIZES[0] },
  });

  const onSubmit = async (values: TrialFormValues, event?: BaseSyntheticEvent) => {
    const error = await submitForm("/api/trial", { ...values, plan, ...honeypotValue(event) });
    if (error) {
      onError(error); // keep the dialog open so the visitor can retry
      return;
    }
    onClose(); // the dialog closes itself when `open` turns false
    // Leads are only stored for the team to follow up; nothing is emailed automatically.
    onSuccess("Thanks! Our team will be in touch shortly to set up your trial.");
    reset();
  };

  return (
    <dialog
      id="dlg"
      ref={ref}
      aria-labelledby="dt"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <h3 id="dt">{plan ? `Get started with ${plan}` : "Start your free trial"}</h3>
        <p className="small m-0">14 days, no credit card required.</p>
        <label htmlFor="em">Work email</label>
        <input id="em" type="email" placeholder="you@company.com" autoComplete="email" required {...register("email")} />
        <label htmlFor="ts">Team size</label>
        <select id="ts" {...register("teamSize")}>
          {TEAM_SIZES.map((size) => (
            <option key={size}>{size}</option>
          ))}
        </select>
        <Honeypot />
        <div className="mt-6 flex gap-2">
          <button type="button" className="btn w flex-1" onClick={() => ref.current?.close()}>
            Cancel
          </button>
          <button type="submit" className="btn p flex-1" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Continue"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
