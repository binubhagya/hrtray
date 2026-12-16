"use client";

import { LogoMark } from "@/components/ui/LogoMark";
import { replayLogoAnimation } from "@/lib/utils";

/** Footer logo: replays the swirl animation and scrolls back to the hero. */
export function FooterLogoButton() {
  return (
    <button
      type="button"
      className="logo flogo"
      aria-label="Back to top"
      onClick={(e) => {
        replayLogoAnimation(e.currentTarget);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <LogoMark className="lgf" />
    </button>
  );
}
