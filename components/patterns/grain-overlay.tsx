import { cn } from "@/lib/utils";

/** Decorative film-grain texture. Parent must be `relative` (or otherwise positioned) for the overlay to anchor correctly. */
export function GrainOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grain-texture pointer-events-none absolute inset-0",
        className,
      )}
    />
  );
}
