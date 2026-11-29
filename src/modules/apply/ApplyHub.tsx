import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/shared/PageHeader'
import { toolAreas } from '../../content'
import { areaTone, pillarIds, toolIcons } from '../../content/stageStyles'
import type { ToolArea } from '../../content/curriculum'

function ToolLink({ area }: { area: ToolArea }) {
  const Icon = toolIcons[area.id]
  const t = areaTone[area.id]
  return (
    <Link
      to={`/apply/${area.id}`}
      className={`flex h-full min-h-20 items-center gap-4 rounded-2xl p-4 transition duration-150 hover:brightness-[1.03] active:scale-[0.985] ${t.soft}`}
    >
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl bg-surface-raised ${t.text}`}>
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-base font-bold ${t.text}`}>{area.title}</span>
        <span className="block text-sm text-ink">{area.tagline}</span>
      </span>
      <ChevronRight className="size-5 shrink-0 text-ink-muted" aria-hidden="true" />
    </Link>
  )
}

export default function ApplyHub() {
  const pillars = pillarIds.map((id) => toolAreas.find((a) => a.id === id)!)
  const extra = toolAreas.filter((a) => !(pillarIds as readonly string[]).includes(a.id))
  return (
    <div className="@container">
      <PageHeader title="Equity Toolkit" />
      <h2 className="mb-3 text-lg font-bold text-ink">Four pillars</h2>
      <ul className="grid gap-3 @min-[560px]:grid-cols-2">
        {pillars.map((a) => (
          <li key={a.id}>
            <ToolLink area={a} />
          </li>
        ))}
      </ul>
      <h2 className="mt-6 mb-3 text-sm font-bold tracking-wider text-ink-muted uppercase">Additional tools</h2>
      <ul className="grid gap-3 @min-[560px]:grid-cols-2">
        {extra.map((a) => (
          <li key={a.id}>
            <ToolLink area={a} />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-muted">Do not enter patient information. Text stays in your browser.</p>
    </div>
  )
}
