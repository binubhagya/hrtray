"use client";

import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from "react";
import { useUI } from "@/components/providers/UIProvider";

type ButtonProps = Omit<ComponentPropsWithoutRef<"button">, "onClick" | "type">;

/** Opens the "start your free trial" dialog. */
export function TrialButton({
  plan,
  onActivate,
  children,
  ...rest
}: ButtonProps & { plan?: string; onActivate?: () => void; children: ReactNode }) {
  const { openTrial } = useUI();
  return (
    <button
      type="button"
      onClick={() => {
        onActivate?.();
        openTrial(plan);
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Opens the contact dialog. */
export function ContactButton({ children, ...rest }: ButtonProps & { children: ReactNode }) {
  const { openContact } = useUI();
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => openContact()} {...rest}>
      {children}
    </button>
  );
}

/** An in-page link to #contact that opens the contact dialog instead of scrolling (falls back to the footer anchor without JS). */
export function ContactLink({
  children,
  onActivate,
  ...rest
}: Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & { children: ReactNode; onActivate?: () => void }) {
  const { openContact } = useUI();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onActivate?.();
    openContact();
  };
  return (
    <a href="#contact" aria-haspopup="dialog" onClick={handle} {...rest}>
      {children}
    </a>
  );
}

/** "Play Video" CTA: opens the product video pop-up. */
export function VideoLink({ children, ...rest }: Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & { children: ReactNode }) {
  const { openVideo } = useUI();
  return (
    <a
      href="#how"
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        openVideo();
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Link to an article page that has not been built yet; shows the original "coming soon" toast. */
export function ComingSoonLink({ children, ...rest }: Omit<ComponentPropsWithoutRef<"a">, "href" | "onClick"> & { children: ReactNode }) {
  const { showToast } = useUI();
  return (
    <a
      href="#blog"
      onClick={(e) => {
        e.preventDefault();
        showToast("Article coming soon");
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
