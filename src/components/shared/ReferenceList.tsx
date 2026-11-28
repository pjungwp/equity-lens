import { BookMarked } from 'lucide-react'
import { getReference } from '../../content'

/** Expandable citation panel (build plan 5.3). */
export function ReferenceList({ ids, label = 'References' }: { ids: string[]; label?: string }) {
  const refs = ids.map(getReference).filter((r) => r !== undefined)
  if (!refs.length) return null
  return (
    <details className="group rounded-xl border border-line bg-surface">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 text-sm font-medium text-ink">
        <BookMarked className="size-4 text-learn" aria-hidden="true" />
        {label} ({refs.length})
        <span className="ml-auto text-ink-muted group-open:rotate-180" aria-hidden="true">
          ▾
        </span>
      </summary>
      <ul className="space-y-2 border-t border-line px-4 py-3 text-sm text-ink-muted">
        {refs.map((r) => (
          <li key={r.id}>
            {r.authors.join(', ')} ({r.year}). {r.title}.{r.journal ? ` ${r.journal}.` : ''}
          </li>
        ))}
      </ul>
    </details>
  )
}
