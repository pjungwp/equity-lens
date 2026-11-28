import { Construction, ShieldAlert } from 'lucide-react'
import type { ReactNode } from 'react'

/** Honest status note for parts of the app that later roadmap phases deliver. */
export function InDevelopment({ phase, children }: { phase: number; children?: ReactNode }) {
  return (
    <div role="note" className="flex gap-3 rounded-xl bg-warn-soft p-4 text-sm text-warn-ink">
      <Construction className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p>
        <strong className="font-semibold">In development (roadmap phase {phase}).</strong>{' '}
        {children ?? 'This section is outlined below and is not interactive yet.'}
      </p>
    </div>
  )
}

export function SafetyNote({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-sm text-ink-muted">
      <ShieldAlert className="mt-0.5 size-5 shrink-0 text-learn" aria-hidden="true" />
      <p>{children}</p>
    </div>
  )
}

/** Marks content that has not yet passed faculty review (build plan 21.2). */
export function DraftBadge({ status }: { status: 'draft' | 'faculty-reviewed' | 'published' | 'retired' }) {
  if (status !== 'draft') return null
  return (
    <span
      className="rounded-full bg-warn-soft px-2.5 py-0.5 text-xs font-medium text-warn-ink"
      title="Draft content awaiting faculty review"
    >
      Draft · awaiting faculty review
    </span>
  )
}
