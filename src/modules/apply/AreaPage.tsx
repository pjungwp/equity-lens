import { Info } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { InDevelopment } from '../../components/shared/Notice'
import { toolAreas } from '../../content'
import { areaTone, toolIcons } from '../../content/stageStyles'
import { toolRegistry } from './registry'

/** Opens the area's first tool immediately; other tools are one tap away. */
export default function AreaPage() {
  const { areaId, toolId } = useParams()
  const area = toolAreas.find((a) => a.id === areaId)
  if (!area) return <Navigate to="/apply" replace />
  const tools = toolRegistry[area.id] ?? []
  const tool = tools.find((t) => t.id === toolId) ?? tools[0]
  if (toolId && !tools.some((t) => t.id === toolId) && tools.length) return <Navigate to={`/apply/${area.id}`} replace />
  const Icon = toolIcons[area.id]
  const tone = areaTone[area.id]

  return (
    <div className="@container">
      <nav aria-label="Breadcrumb" className="mb-2 text-sm text-ink-muted">
        <Link to="/apply" className="underline underline-offset-2 hover:text-ink">
          Toolkit
        </Link>{' '}
        / <span className="text-ink">{area.title}</span>
      </nav>
      {tools.length === 0 ? (
        <InDevelopment phase={area.phase} />
      ) : (
        <>
          <nav aria-label={`${area.title} tools`} className="-mx-[var(--page-padding)] mb-4 overflow-x-auto px-[var(--page-padding)]">
            <ul className="flex w-max gap-2">
              {tools.map((t) => {
                const active = tool.id === t.id
                return (
                  <li key={t.id}>
                    <Link
                      to={`/apply/${area.id}/${t.id}`}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-11 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap transition-colors ${
                        active ? `${tone.solid} text-on-accent` : 'border border-line bg-surface-raised text-ink-muted hover:text-ink'
                      }`}
                    >
                      {t.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
          <header className="mb-4 flex items-start gap-3">
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tone.soft} ${tone.text}`}>
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h1 className="text-xl font-bold text-ink min-[600px]:text-2xl">{tool.title}</h1>
              <details className="text-sm text-ink-muted">
                <summary className="inline-flex min-h-8 cursor-pointer items-center gap-1">
                  <Info className="size-4" aria-hidden="true" /> About this tool
                </summary>
                <p className="max-w-[70ch]">{tool.description}</p>
              </details>
            </div>
          </header>
          <div className="min-w-0" key={tool.id}>
            {tool.render()}
          </div>
        </>
      )}
    </div>
  )
}
