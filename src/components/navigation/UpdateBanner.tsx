import { RefreshCw, X } from 'lucide-react'
import { useUpdates } from '../../app/UpdateContext'
import { reloadToUpdate } from '../../app/updateCheck'
import { APP_VERSION } from '../../content/curriculum'

/** Shown when a newer Equity Lens release has been deployed since this page loaded. */
export function UpdateBanner() {
  const { available, dismiss } = useUpdates()
  if (!available) return null
  const label = available.version !== APP_VERSION ? `Version ${available.version} is available.` : 'A new update is available.'
  return (
    <div role="status" className="animate-rise border-b border-line bg-apply-soft px-4 py-2.5 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 text-sm text-ink">
        <RefreshCw className="size-4 text-apply" aria-hidden="true" />
        <span className="font-medium">{label}</span>
        <span className="text-ink-muted">Reload to get the latest content. Your saved progress stays.</span>
        <span className="ml-auto flex gap-2">
          <button type="button" onClick={reloadToUpdate} className="min-h-9 rounded-full bg-brand px-4 font-semibold text-on-accent">
            Reload now
          </button>
          <button type="button" onClick={dismiss} aria-label="Dismiss update notice" className="grid size-9 place-items-center rounded-full text-ink-muted hover:bg-surface">
            <X className="size-4" aria-hidden="true" />
          </button>
        </span>
      </div>
    </div>
  )
}

export function VersionBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`tabular inline-flex items-center rounded-full border border-line bg-surface px-2 py-0.5 text-[0.7rem] font-semibold text-ink-muted ${className}`}
      title={`Equity Lens version ${APP_VERSION}`}
    >
      v{APP_VERSION}
    </span>
  )
}
