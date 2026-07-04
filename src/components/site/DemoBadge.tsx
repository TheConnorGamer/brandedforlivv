export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--color-ember)]/20 bg-[var(--color-ember)]/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-ember)] backdrop-blur ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-ember)] opacity-40" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-ember)]" />
      </span>
      Demo concept
    </span>
  );
}
