import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/shared/PageHeader'
import { toolAreas } from '../../content'
import { toolIcons } from '../../content/stageStyles'

export default function ApplyHub() {
  return (
    <>
      <PageHeader title="Equity Toolkit" />
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-3">
        {toolAreas.map((area) => {
          const Icon = toolIcons[area.id]
          return (
            <li key={area.id}>
              <Link
                to={`/apply/${area.id}`}
                className="flex h-full min-h-20 items-center gap-4 rounded-(--radius-card) border border-line bg-surface-raised p-4 transition-colors hover:border-apply"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-apply-soft text-apply">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{area.title}</span>
                  <span className="block text-sm text-ink-muted">{area.tagline}</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-ink-muted" aria-hidden="true" />
              </Link>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-xs text-ink-muted">Do not enter patient information. Text stays in your browser.</p>
    </>
  )
}
