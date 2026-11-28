import { ExternalLink } from 'lucide-react'
import { organizations } from '../../content/toolkit/governance'

export function Resources() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-ink-muted">You don’t have to start a movement. Show up for the ones already underway.</p>
      <ul className="grid gap-4 md:grid-cols-2">
        {organizations.map((o) => (
          <li key={o.name} className="rounded-(--radius-card) border border-line bg-surface shadow-soft p-4">
            <h3 className="font-semibold text-ink">{o.name}</h3>
            <p className="mt-1 text-sm text-ink">{o.what}</p>
            <p className="mt-2 text-sm text-ink">
              <span className="font-medium">Your move: </span>
              {o.move}
            </p>
            {o.url && (
              <a href={o.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-learn underline-offset-2 hover:underline">
                {o.url.replace(/^https:\/\/(www\.)?/, '')} <ExternalLink className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
