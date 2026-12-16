import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
  /** Use when the mark stands alone (not inside a labelled link/button). */
  label?: string;
}

/** The HRTray badge with its four animated corner swirls (drawn with CSS backgrounds from /public/images). */
export function LogoMark({ className, label }: LogoMarkProps) {
  return (
    <span
      className={cn("lg", className)}
      {...(label ? { role: "img", "aria-label": label } : {})}
    >
      <i className="a tl" />
      <i className="a tr" />
      <i className="a bl" />
      <i className="a br" />
    </span>
  );
}
