import { ExternalLink } from 'lucide-react'
import { Card } from '../components/cards/Card'
import { SafetyNote } from '../components/shared/Notice'
import { PageHeader } from '../components/shared/PageHeader'
import { references } from '../content'

export default function Evidence() {
  const sorted = [...references].sort((a, b) => a.authors[0].localeCompare(b.authors[0]))
  return (
    <>
      <PageHeader eyebrow="Evidence library" title="References">
        The foundation of the library is the bibliography of the original NMA lecture.
      </PageHeader>
      <div className="space-y-4">
        <SafetyNote>
          Summaries describe how the lecture uses each source. They are drafts awaiting faculty review, and publication
          details will be verified before release.
        </SafetyNote>
        <ul className="space-y-3">
          {sorted.map((r) => (
            <li key={r.id}>
              <Card>
                <p className="text-xs font-semibold uppercase tracking-wider text-learn">{r.clinicalRelevance}</p>
                <h2 className="mt-1 font-semibold text-ink">{r.title}</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  {r.authors.join(', ')} · {r.year}
                  {r.journal ? ` · ${r.journal}` : ''}
                </p>
                <p className="mt-2 text-sm text-ink">{r.summary}</p>
                {r.url && (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-learn underline-offset-2 hover:underline"
                  >
                    Visit website <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
