/**
 * Syn wordmark. F1 replaces the Poracode "Pora·code" lockup. Layout
 * consumers stay the same; only the visible mark changes.
 */
export function BrandWordmark({ className }: { className?: string | undefined }) {
  return (
    <span className={className} aria-label="Syn">
      <span className="font-semibold tracking-[0.04em]" aria-hidden="true">
        Syn
      </span>
    </span>
  );
}
