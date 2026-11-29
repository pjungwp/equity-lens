import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/shared/PageHeader'
import { toolAreas } from '../../content'
import { areaTone, pillarIds, toolIcons } from '../../content/stageStyles'
import type { ToolArea } from '../../content/curriculum'
import { PillarInfoButton } from './PillarInfoButton'

function ToolLink({ area }: { area: ToolArea }) {
  const Icon = toolIcons[area.id]
  const t = areaTone[area.id]
  return (
    <Link
      to={`/apply/${area.id}`}
      className={`flex h-full min-h-20 items-center gap-4 rounded-2xl p-4 transition duration-150 hover:brightness-[1.03] active:scale-[0.985] pr-12 ${t.soft}`}
    >
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl bg-surface-raised ${t.text}`}>
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block text-base font-bold ${t.text}`}>{area.title}</span>
        <span className="block text-sm text-ink">{area.tagline}</span>
      </span>
          </Link>
  )
}

export default function ApplyHub() {
  const pillars = pillarIds.map((id) => toolAreas.find((a) => a.id === id)!)
  return (
    <div className="@container">
      <PageHeader title="Equity Toolkit" meta="Four pillars" />
      <ul className="grid gap-3 @min-[560px]:grid-cols-2">
        {pillars.map((a) => (
          <li key={a.id} className="relative">
            <ToolLink area={a} />
            <PillarInfoButton areaId={a.id} title={a.title} className="top-1/2 right-1 -translate-y-1/2" />
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-muted">Do not enter patient information. Text stays in your browser.</p>
    </div>
  )
}
