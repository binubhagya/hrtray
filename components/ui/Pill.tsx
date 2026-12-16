import type { ReactNode } from "react";

/** Small uppercase eyebrow label. `dot` adds the accent bullet used by most section headers. */
export function Pill({ children, dot = true, className }: { children: ReactNode; dot?: boolean; className?: string }) {
  return (
    <span className={className ? `pill ${className}` : "pill"}>
      {dot && <i />}
      {children}
    </span>
  );
}
