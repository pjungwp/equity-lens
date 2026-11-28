import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import { InDevelopment } from '../../components/shared/Notice'
import { PageHeader } from '../../components/shared/PageHeader'
import { toolAreas } from '../../content'
import { toolRegistry } from './registry'

export default function AreaPage() {
  const { areaId, toolId } = useParams()
  const area = toolAreas.find((a) => a.id === areaId)
  if (!area) return <Navigate to="/apply" replace />
  const tools = toolRegistry[area.id] ?? []
  const tool = tools.find((t) => t.id === toolId) ?? tools[0]
  if (toolId && !tools.some((t) => t.id === toolId) && tools.length) return <Navigate to={`/apply/${area.id}`} replace />

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <Link to="/apply" className="text-ink-muted hover:text-ink">
          Apply
        </Link>
        <span className="text-ink-muted"> / </span>
        <span className="text-ink">{area.title}</span>
      </nav>
      <PageHeader eyebrow={area.title} title={tool ? tool.title : area.title}>
        {tool ? tool.description : area.tagline}
      </PageHeader>
      {tools.length === 0 ? (
        <InDevelopment phase={area.phase} />
      ) : (
        <div className="lg:grid lg:grid-cols-[14rem_1fr] lg:gap-8">
          <nav aria-label={`${area.title} tools`} className="-mx-4 mb-6 overflow-x-auto px-4 lg:mx-0 lg:mb-0 lg:px-0">
            <ul className="flex gap-2 lg:flex-col">
              {tools.map((t, i) => (
                <li key={t.id} className="shrink-0">
                  <NavLink
                    to={`/apply/${area.id}/${t.id}`}
                    className={() => {
                      const active = tool.id === t.id || (!toolId && i === 0)
                      return `flex min-h-11 items-center rounded-xl px-3 text-sm font-medium ${active ? 'bg-apply-soft text-ink' : 'text-ink-muted hover:bg-surface-muted hover:text-ink'}`
                    }}
                    aria-current={tool.id === t.id ? 'page' : undefined}
                  >
                    {t.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0" key={tool.id}>
            {tool.render()}
          </div>
        </div>
      )}
    </>
  )
}
