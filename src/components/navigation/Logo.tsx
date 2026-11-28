export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-navy dark:fill-[#1f4a68]" />
        <circle cx="16" cy="16" r="8" fill="none" stroke="#fff" strokeWidth="2.5" />
        <circle cx="16" cy="16" r="3" fill="#2FB3B6" />
      </svg>
      <span className="leading-tight">
        <span className="block font-semibold text-brand">Equity Lens</span>
        {!compact && <span className="block text-xs text-ink-muted">From Bias Amplifier to Equity Tool</span>}
      </span>
    </span>
  )
}
