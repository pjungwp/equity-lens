import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SafetyNote } from '../components/shared/Notice'
import { PageHeader } from '../components/shared/PageHeader'
import { modules, references, toolAreas } from '../content'

/**
 * Evidence library. Each card shows the concept a source supports, how the lecture uses it,
 * any recorded limitations, and where to learn about it and put it into practice in the app.
 * Nothing here is newly authored evidence: summaries describe the lecture's use of each source.
 */
export default function Evidence() {
  const [moduleFilter, setModuleFilter] = useState<string>('all')
  const sorted = [...references]
    .sort((a, b) => a.authors[0].localeCompare(b.authors[0]))
    .filter((r) => moduleFilter === 'all' || r.relatedModuleIds.includes(moduleFilter))

  return (
    <>
      <PageHeader eyebrow="Evidence library" title="References">
        The foundation of the library is the bibliography of the original NMA lecture. Each card links to the modules that
        teach the idea and the tools that put it into practice.
      </PageHeader>
      <div className="space-y-6">
        <SafetyNote>
          Summaries describe how the lecture uses each source. They are drafts awaiting faculty review, and publication
          details will be verified before release.
        </SafetyNote>

        <div>
          <label htmlFor="ev-filter" className="text-sm font-medium text-ink">
            Show sources for
          </label>
          <select
            id="ev-filter"
            value={moduleFilter}
            onChange={(e) => setModuleFilter(e.target.value)}
            className="mt-1 block min-h-11 w-full max-w-sm rounded-xl border border-line bg-surface-raised px-3 text-ink"
          >
            <option value="all">All modules</option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                Module {m.number}: {m.title}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm text-ink-muted" role="status">
            {sorted.length} source{sorted.length === 1 ? '' : 's'}
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2">
          {sorted.map((r) => {
            const mods = modules.filter((m) => r.relatedModuleIds.includes(m.id))
            const tools = toolAreas.filter((t) => r.relatedToolIds.includes(t.id))
            return (
              <li key={r.id}>
                <article className="flex h-full flex-col rounded-(--radius-card) border border-line bg-surface-raised p-5 shadow-soft">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-assess">Main concept · {r.clinicalRelevance}</p>
                  <h2 className="mt-2 text-xl leading-snug text-ink">{r.title}</h2>
                  <p className="tabular mt-1 text-sm text-ink-muted">
                    {r.authors.join(', ')} · {r.year}
                    {r.journal ? ` · ${r.journal}` : ''}
                  </p>
                  <h3 className="mt-4 text-sm font-semibold text-ink">Why it matters here</h3>
                  <p className="mt-1 text-sm text-ink">{r.summary}</p>
                  {r.limitations.length > 0 && (
                    <>
                      <h3 className="mt-3 text-sm font-semibold text-ink">Limitations</h3>
                      <ul className="mt-1 list-disc pl-5 text-sm text-ink">
                        {r.limitations.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {(mods.length > 0 || tools.length > 0) && (
                    <>
                      <h3 className="mt-4 text-sm font-semibold text-ink">Learn it and put it into practice</h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {mods.map((m) => (
                          <li key={m.id}>
                            <Link to={`/learn/${m.id}`} className="inline-flex min-h-9 items-center gap-1 rounded-full bg-learn-soft px-3 text-sm text-ink">
                              Module {m.number}: {m.title}
                            </Link>
                          </li>
                        ))}
                        {tools.map((t) => (
                          <li key={t.id}>
                            <Link to={`/apply/${t.id}`} className="inline-flex min-h-9 items-center gap-1 rounded-full bg-apply-soft px-3 text-sm text-ink">
                              {t.title} tools <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  {r.url && (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-learn underline-offset-2 hover:underline"
                    >
                      Visit source <ExternalLink className="size-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </article>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
