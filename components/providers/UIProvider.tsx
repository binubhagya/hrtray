"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ContactDialog } from "@/components/dialogs/ContactDialog";
import { TrialDialog } from "@/components/dialogs/TrialDialog";
import { VideoModal } from "@/components/dialogs/VideoModal";
import { Toast } from "@/components/ui/Toast";

interface UIContextValue {
  showToast: (message: string) => void;
  openTrial: (plan?: string) => void;
  openContact: () => void;
  openVideo: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}

const TOAST_MS = 2600;

/** Owns the site-wide overlays (toast, trial dialog, contact dialog, video pop-up) and exposes openers to any client component. */
export function UIProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState({ message: "", visible: false });
  const [trial, setTrial] = useState<{ open: boolean; plan?: string }>({ open: false });
  const [contactOpen, setContactOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), TOAST_MS);
  }, []);

  // Stable references: VideoModal re-subscribes its listeners whenever `onClose` changes.
  const closeTrial = useCallback(() => setTrial((t) => ({ ...t, open: false })), []);
  const closeContact = useCallback(() => setContactOpen(false), []);
  const closeVideo = useCallback(() => setVideoOpen(false), []);

  const value = useMemo<UIContextValue>(
    () => ({
      showToast,
      openTrial: (plan) => setTrial({ open: true, plan }),
      openContact: () => setContactOpen(true),
      openVideo: () => setVideoOpen(true),
    }),
    [showToast],
  );

  return (
    <UIContext.Provider value={value}>
      {children}
      <TrialDialog
        open={trial.open}
        plan={trial.plan}
        onClose={closeTrial}
        onSuccess={showToast}
        onError={showToast}
      />
      <ContactDialog open={contactOpen} onClose={closeContact} onError={showToast} />
      <VideoModal open={videoOpen} onClose={closeVideo} />
      <Toast message={toast.message} visible={toast.visible} />
    </UIContext.Provider>
  );
}
