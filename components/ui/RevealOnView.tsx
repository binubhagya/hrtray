"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealOnViewProps {
  className?: string;
  id?: string;
  children: ReactNode;
  /** Visible fraction that triggers the reveal. */
  threshold: number;
  /** How long the `go` (animating) class stays on, in ms. */
  duration: number;
}

type Phase = "pre" | "go" | "done";

/**
 * Renders its children inside a div that starts in the `pre` state (hidden by CSS), switches to `go` the first
 * time it scrolls into view, then to `done` once the entrance animation has finished.
 * Content is server-rendered; only this wrapper is a client component.
 */
export function RevealOnView({ className, id, children, threshold, duration }: RevealOnViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("pre");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        setPhase("go");
        timer = setTimeout(() => setPhase("done"), duration);
      },
      { threshold },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [threshold, duration]);

  return (
    <div ref={ref} id={id} className={cn(className, phase === "pre" && "pre", phase === "go" && "go")}>
      {children}
    </div>
  );
}

