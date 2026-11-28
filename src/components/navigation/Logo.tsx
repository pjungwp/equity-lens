export function LogoMark({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} shrink-0`} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#163D37" />
      <circle cx="15" cy="15" r="7.5" fill="none" stroke="#EBD8A7" strokeWidth="2.4" />
      <path d="M20.5 20.5 25 25" stroke="#EBD8A7" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11.2 15.6a3.9 3.9 0 0 0 7.6 0" fill="none" stroke="#E0896F" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="leading-tight">
        <span className={`block font-serif text-lg font-semibold tracking-tight text-brand ${compact ? "max-[420px]:sr-only" : ""}`}>Equity Lens</span>
        {!compact && <span className="block text-xs text-ink-muted">From Bias Amplifier to Equity Tool</span>}
      </span>
    </span>
  )
}
