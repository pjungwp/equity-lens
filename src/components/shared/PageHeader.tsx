import type { ReactNode } from 'react'

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <header className="mb-10 animate-rise">
      {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-assess">{eyebrow}</p>}
      <h1 className="text-3xl text-ink sm:text-[2.6rem] sm:leading-[1.1]">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-muted">{children}</div>}
    </header>
  )
}
