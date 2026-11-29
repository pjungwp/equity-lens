export function LogoMark({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} shrink-0`} aria-hidden="true">
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8.5" fill="#163D37" stroke="#EBD8A7" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="15" cy="15" r="7.5" fill="none" stroke="#EBD8A7" strokeWidth="2.4" />
      <path d="M20.5 20.5 25 25" stroke="#EBD8A7" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M11.2 15.6a3.9 3.9 0 0 0 7.6 0" fill="none" stroke="#E0896F" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}
