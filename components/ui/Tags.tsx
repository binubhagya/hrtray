import { cn } from "@/lib/utils";

export function Tags({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <div className={cn("tg", className)}>
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
