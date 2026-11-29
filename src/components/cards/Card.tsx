import type { ReactNode } from 'react'

export function Card({ children, className = '', id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`scroll-mt-28 rounded-(--radius-card) border border-line bg-surface-raised p-4 min-[600px]:p-5 ${className}`}>
      {children}
    </div>
  )
}
