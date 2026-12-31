interface AdSlotCardProps {
  slotName?: string;
  compact?: boolean;
}

export function AdSlotCard({
  slotName = "Sponsored Recommendation",
  compact = false,
}: AdSlotCardProps) {
  return (
    <aside
      aria-label="Advertisement"
      className={`rounded-xl border border-dashed border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 text-center sm:rounded-2xl ${
        compact ? "p-3 sm:p-4" : "px-3.5 py-4 sm:px-5 sm:py-5"
      }`}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
        Advertisement
      </p>
      <div className={`mx-auto mt-2 max-w-md ${compact ? "space-y-1" : "space-y-1.5"}`}>
        <p className="text-sm font-medium text-[var(--color-ink)]">
          {slotName}
        </p>
        <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
          Minimal ad card slot reserved for future monetization (Google AdSense
          or direct sponsor). Kept clean so it never blocks your reading flow.
        </p>
      </div>
    </aside>
  );
}
