/** Join class names, skipping falsy values. Returns undefined (no attribute) when nothing is left. */
export function cn(...parts: (string | false | null | undefined)[]): string | undefined {
  return parts.filter(Boolean).join(" ") || undefined;
}

/** True when the visitor asked the OS to reduce motion. Safe to call only in the browser. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Restart the four corner-swirl animations of every logo mark inside `root`. */
export function replayLogoAnimation(root: ParentNode): void {
  const arcs = root.querySelectorAll<HTMLElement>(".lg .a");
  if (!arcs.length) return;
  arcs.forEach((a) => {
    a.style.animation = "none";
  });
  void (root instanceof HTMLElement ? root.offsetWidth : document.body.offsetWidth);
  arcs.forEach((a) => {
    a.style.animation = "";
    a.style.animationDelay = "var(--d,0s)";
  });
}
