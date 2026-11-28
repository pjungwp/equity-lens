import type { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-(--radius-card) border border-line bg-surface-raised p-5 shadow-soft ${className}`}>{children}</div>
}
