"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

/** Delay between the video ending and the pop-up closing itself. */
const AUTO_CLOSE_MS = 3000;

/**
 * Product-video pop-up. Always mounted (hidden with CSS visibility) so it can fade in/out.
 * Behaviour carried over from the original: plays on open, traps focus, closes on Esc / backdrop / close button,
 * restores focus to the trigger, and closes itself 3s after the video finishes.
 */
export function VideoModal({ open, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const video = videoRef.current;
    const closeBtn = closeRef.current;
    if (!video || !closeBtn) return;

    const trigger = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    video.play().catch(() => {});
    closeBtn.focus({ preventScroll: true });

    let endTimer: ReturnType<typeof setTimeout> | null = null;
    const cancelEnd = () => {
      if (endTimer) clearTimeout(endTimer);
      endTimer = null;
    };
    // Hold on the last frame, leave fullscreen, close, and rewind for next time.
    const onEnded = () => {
      cancelEnd();
      endTimer = setTimeout(() => {
        endTimer = null;
        const doc = document as Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
        if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
        else if (doc.webkitFullscreenElement) doc.webkitExitFullscreen?.();
        onClose();
        video.currentTime = 0;
      }, AUTO_CLOSE_MS);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const order: HTMLElement[] = [closeBtn, video];
        const i = order.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          video.focus();
        } else if (!e.shiftKey && i === order.length - 1) {
          e.preventDefault();
          closeBtn.focus();
        }
      }
    };

    video.addEventListener("ended", onEnded);
    video.addEventListener("play", cancelEnd);
    video.addEventListener("seeking", cancelEnd);
    document.addEventListener("keydown", onKey);

    return () => {
      cancelEnd();
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("play", cancelEnd);
      video.removeEventListener("seeking", cancelEnd);
      document.removeEventListener("keydown", onKey);
      video.pause();
      document.body.style.overflow = "";
      trigger?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <div
      className={cn("vm", open && "on")}
      role="dialog"
      aria-modal="true"
      aria-label="HRTray product video"
      aria-hidden={!open}
      inert={!open}
    >
      <div className="vm-bd" onClick={onClose} />
      <div className="vm-box">
        <button ref={closeRef} className="vm-x" type="button" aria-label="Close video" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </svg>
        </button>
        <video ref={videoRef} controls playsInline preload="none" poster="/images/hero-office-poster.jpg">
          <source src="/video/Hrtray-V1.mp4" type="video/mp4" />
          Your browser can&rsquo;t play this video.
        </video>
      </div>
    </div>
  );
}
