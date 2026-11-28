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
