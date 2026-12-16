import { useEffect, type RefObject } from "react";

/** Keeps a native <dialog> in sync with an `open` flag (showModal / close). */
export function useDialogSync(ref: RefObject<HTMLDialogElement | null>, open: boolean) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [ref, open]);
}
