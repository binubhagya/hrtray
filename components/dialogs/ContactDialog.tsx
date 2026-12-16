"use client";

import { useRef, useState, type BaseSyntheticEvent } from "react";
import { useForm, type FieldPath } from "react-hook-form";
import { Honeypot, honeypotValue } from "./Honeypot";
import { submitForm } from "./submitForm";
import { useDialogSync } from "./useDialogSync";
import { Pill } from "@/components/ui/Pill";
import { cn } from "@/lib/utils";
import type { ContactFormValues } from "@/types";

/** Saved to Strapi (collection "Contact Submissions") by the route handler in app/api/contact. */
const CONTACT_ENDPOINT = "/api/contact";

const rules = {
  name: (v: string) => (v.trim().length < 2 ? "Please enter your name." : true),
  email: (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? true : "Please enter a valid email address."),
  mobile: (v: string) => {
    const digits = v.replace(/\D/g, "");
    return /^[+()\d\s-]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15 ? true : "Please enter a valid mobile number.";
  },
  description: (v: string) => (v.trim().length < 10 ? "Please add a short description (at least 10 characters)." : true),
} satisfies Record<keyof ContactFormValues, (v: string) => true | string>;

interface ContactDialogProps {
  open: boolean;
  onClose: () => void;
  onError: (message: string) => void;
}

export function ContactDialog({ open, onClose, onError }: ContactDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useDialogSync(ref, open);
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    trigger,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: { name: "", email: "", mobile: "", description: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  // Same behaviour as the original: validate on blur only once the field has a value or is already invalid.
  const field = (name: FieldPath<ContactFormValues>) =>
    register(name, {
      validate: rules[name],
      onBlur: () => {
        if (getValues(name) || errors[name]) void trigger(name);
      },
    });

  const close = () => ref.current?.close();

  const onSubmit = async (values: ContactFormValues, event?: BaseSyntheticEvent) => {
    const data: ContactFormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      mobile: values.mobile.trim(),
      description: values.description.trim(),
    };
    const error = await submitForm(CONTACT_ENDPOINT, { ...data, ...honeypotValue(event) });
    if (error) onError(error);
    else setSent(true);
  };

  const handleClosed = () => {
    reset();
    setSent(false);
    onClose();
  };

  const props = (name: FieldPath<ContactFormValues>) => ({
    ...field(name),
    className: cn(errors[name] && "bad"),
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": `${name}-e`,
  });

  return (
    <dialog
      id="cdlg"
      ref={ref}
      aria-labelledby="cdt"
      onClose={handleClosed}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button type="button" className="cd-x" aria-label="Close contact form" onClick={close}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      </button>

      {sent ? (
        <div className="cd-ok">
          <div className="cd-tick" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30">
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
          <h3>Thank you!</h3>
          <p className="small m-0 mb-6">We&rsquo;ve received your message and will get in touch shortly.</p>
          <button type="button" className="btn p w-full" autoFocus onClick={close}>
            Done
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
          <Pill>Contact</Pill>
          <h3 id="cdt">We&rsquo;re Just a Message Away.</h3>
          <p className="small m-0">Tell us a little about your hiring needs and our team will get back to you.</p>

          <label htmlFor="cn">Name</label>
          <input id="cn" type="text" autoComplete="name" placeholder="Your full name" {...props("name")} />
          <div className="cd-e" id="name-e" role="alert">{errors.name?.message}</div>

          <label htmlFor="ce">Email</label>
          <input id="ce" type="email" autoComplete="email" placeholder="you@company.com" {...props("email")} />
          <div className="cd-e" id="email-e" role="alert">{errors.email?.message}</div>

          <label htmlFor="cm">Mobile number</label>
          <input id="cm" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210" {...props("mobile")} />
          <div className="cd-e" id="mobile-e" role="alert">{errors.mobile?.message}</div>

          <label htmlFor="cd">Description</label>
          <textarea id="cd" rows={4} maxLength={1000} placeholder="How can we help you?" {...props("description")} />
          <div className="cd-e" id="description-e" role="alert">{errors.description?.message}</div>

          <Honeypot />

          <div className="mt-6 flex gap-2">
            <button type="button" className="btn w flex-1" onClick={close}>
              Cancel
            </button>
            <button type="submit" className="btn p flex-1" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
