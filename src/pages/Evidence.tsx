import { ArrowUpRight, ChevronDown, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/shared/PageHeader'
import { modules, references, toolAreas } from '../content'
import type { EvidenceReference } from '../types/schemas'

/**
 * References. Narrow screens: a compact expandable list. Wide screens (foldable inner
 * display and up): the list beside the selected source's details. One selection state
 * drives both, so folding or resizing keeps the open item.
 * Summaries describe how the lecture uses each source; nothing here is newly authored evidence.
 */
function Detail({ r }: { r: EvidenceReference }) {
  const mods = modules.filter((m) => r.relatedModuleIds.includes(m.id))
  const tools = toolAreas.filter((t) => r.relatedToolIds.includes(t.id))
  return (
    <div className="space-y-3 text-sm">
      <p className="text-xs font-semibold uppercase tracking-wider text-apply">{r.clinicalRelevance}</p>
      <p className="tabular text-ink-muted">
        {r.authors.join(', ')} · {r.year}
        {r.journal ? ` · ${r.journal}` : ''}
      </p>
      <div>
        <h3 className="font-semibold text-ink">Why it matters here</h3>
        <p className="mt-1 text-ink">{r.summary}</p>
      </div>
      {r.limitations.length > 0 && (
        <div>
          <h3 className="font-semibold text-ink">Limitations</h3>
          <ul className="mt-1 list-disc pl-5 text-ink">
            {r.limitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      )}
      {(mods.length > 0 || tools.length > 0) && (
        <ul className="flex flex-wrap gap-2" aria-label="Related modules and tools">
          {mods.map((m) => (
            <li key={m.id}>
              <Link to={`/learn/${m.id}`} className="inline-flex min-h-9 items-center rounded-full bg-learn-soft px-3 text-ink">
                {m.short}
              </Link>
            </li>
          ))}
          {tools.map((t) => (
            <li key={t.id}>
              <Link to={`/apply/${t.id}`} className="inline-flex min-h-9 items-center gap-1 rounded-full bg-apply-soft px-3 text-ink">
                {t.title} <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}
      {r.url && (
        <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-1 font-medium text-primary underline-offset-2 hover:underline">
          Visit source <ExternalLink className="size-3.5" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  )
}

export default function Evidence() {
  const [moduleFilter, setModuleFilter] = useState('all')
  const sorted = [...references]
    .sort((a, b) => a.authors[0].localeCompare(b.authors[0]))
    .filter((r) => moduleFilter === 'all' || r.relatedModuleIds.includes(moduleFilter))
  const [selected, setSelected] = useState<string | null>(null)
  const current = sorted.find((r) => r.id === selected) ?? null

  return (
    <>
      <PageHeader title="References" meta={`${sorted.length} sources`} />
      <div className="mb-4">
        <label htmlFor="ev-filter" className="sr-only">
          Filter by module
        </label>
        <select
          id="ev-filter"
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="min-h-11 w-full max-w-xs rounded-xl border border-line bg-surface-raised px-3 text-sm text-ink"
        >
          <option value="all">All modules</option>
          {modules.map((m) => (
            <option key={m.id} value={m.id}>
              {m.number}. {m.short}
            </option>
          ))}
        </select>
      </div>
      <div className="@container">
        <div className="grid gap-4 @min-[720px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @min-[720px]:items-start">
          <ul className="divide-y divide-line overflow-hidden rounded-(--radius-card) border border-line bg-surface-raised">
            {sorted.map((r) => {
              const open = selected === r.id
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setSelected(open ? null : r.id)}
                    className={`flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-surface-muted ${open ? 'bg-surface-muted' : ''}`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium text-ink">{r.title}</span>
                      <span className="tabular block text-sm text-ink-muted">
                        {r.authors[0].split(',')[0]} · {r.year}
                      </span>
                    </span>
                    <ChevronDown className={`mt-1 size-4 shrink-0 text-ink-muted transition-transform @min-[720px]:-rotate-90 ${open ? 'rotate-180 @min-[720px]:rotate-0' : ''}`} aria-hidden="true" />
                  </button>
                  {open && (
                    <div className="px-4 pb-4 @min-[720px]:hidden">
                      <Detail r={r} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
          <aside aria-label="Selected reference" className="hidden rounded-(--radius-card) border border-line bg-surface-raised p-5 @min-[720px]:sticky @min-[720px]:top-24 @min-[720px]:block">
            {current ? (
              <>
                <h2 className="mb-3 text-lg font-semibold text-ink">{current.title}</h2>
                <Detail r={current} />
              </>
            ) : (
              <p className="text-sm text-ink-muted">Select a source to see details.</p>
            )}
          </aside>
        </div>
      </div>
      <p className="mt-4 text-xs text-ink-muted">Summaries describe how the lecture uses each source. Drafts awaiting faculty review.</p>
    </>
  )
}
