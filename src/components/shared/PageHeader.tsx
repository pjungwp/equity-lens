import type { ReactNode } from 'react'

/** Compact page title. `meta` is a short status line (e.g. "2 of 5 completed"). */
export function PageHeader({ title, meta, children }: { title: string; meta?: ReactNode; children?: ReactNode }) {
  return (
    <header className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
      <h1 className="text-2xl font-bold text-ink min-[600px]:text-[1.75rem]">{title}</h1>
      {meta && <p className="tabular text-sm text-ink-muted">{meta}</p>}
      {children && <div className="w-full max-w-[70ch] text-ink-muted">{children}</div>}
    </header>
  )
}
