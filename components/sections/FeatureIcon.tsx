import type { Feature } from "@/types";

/** Line icons for the four feature cards (kept from the original markup). */
export function FeatureIcon({ id }: { id: Feature["id"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="30"
      height="30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {id === "resume-match" && (
        <>
          <path d="M13.5 3H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
          <path d="M13.5 3l4.5 4.5V10" />
          <path d="M13.5 3v3.5a1 1 0 0 0 1 1H18" />
          <circle cx="16.5" cy="16.5" r="3.2" />
          <path d="M18.9 18.9L21.2 21.2" />
        </>
      )}
      {id === "career-plugin" && (
        <>
          <path d="M9 3v5M15 3v5" />
          <path d="M6 8h12v3a6 6 0 0 1-12 0z" />
          <path d="M12 17v4" />
        </>
      )}
      {id === "pipeline" && (
        <>
          <rect x="3.5" y="4" width="5" height="16" rx="1.6" />
          <rect x="9.5" y="4" width="5" height="10" rx="1.6" />
          <rect x="15.5" y="4" width="5" height="13" rx="1.6" />
        </>
      )}
      {id === "portals" && (
        <>
          <circle cx="9" cy="8.5" r="3.2" />
          <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
          <circle cx="17" cy="9.5" r="2.5" />
          <path d="M16 14.6a4.5 4.5 0 0 1 4.8 4.4" />
        </>
      )}
    </svg>
  );
}
