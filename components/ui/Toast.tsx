import { cn } from "@/lib/utils";

export function Toast({ message, visible }: { message: string; visible: boolean }) {
  return (
    <div className={cn("toast", visible && "on")} role="status" aria-live="polite">
      {message}
    </div>
  );
}
