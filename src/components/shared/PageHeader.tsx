import type { ReactNode } from 'react'

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-8">
      {eyebrow && <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-learn">{eyebrow}</p>}
      <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{title}</h1>
      {children && <div className="mt-2 max-w-2xl text-ink-muted">{children}</div>}
    </header>
  )
}
