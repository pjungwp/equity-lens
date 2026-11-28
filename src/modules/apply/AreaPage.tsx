import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import { InDevelopment } from '../../components/shared/Notice'
import { toolAreas } from '../../content'
import { areaArt } from '../../components/illustrations/Illustrations'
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
        <Link to="/apply" className="text-ink-muted underline underline-offset-2 hover:text-ink">
          Apply
        </Link>
        <span className="text-ink-muted"> / </span>
        <span className="text-ink">{area.title}</span>
      </nav>
      {(() => {
        const Art = areaArt[area.id]
        const lab = area.id === 'bias-lab'
        return (
          <div
            className={`mb-8 grid items-center gap-6 rounded-(--radius-hero) p-6 sm:grid-cols-[1fr_auto] sm:p-8 ${lab ? 'bg-hero text-hero-ink' : 'bg-surface-raised shadow-soft'}`}
          >
            <header className="animate-rise">
              <p className={`mb-2 text-xs font-semibold uppercase tracking-[0.16em] ${lab ? 'text-hero-accent' : 'text-assess'}`}>
                {area.title} · {area.tagline}
              </p>
              <h1 className={`text-3xl sm:text-[2.4rem] sm:leading-tight ${lab ? '' : 'text-ink'}`}>{tool ? tool.title : area.title}</h1>
              <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${lab ? 'opacity-90' : 'text-ink-muted'}`}>
                {tool ? tool.description : area.tagline}
              </p>
            </header>
            <Art className="hidden w-44 sm:block lg:w-52" />
          </div>
        )
      })()}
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
                      return `flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors ${active ? 'bg-brand text-on-accent' : 'border border-line bg-surface-raised text-ink-muted hover:text-ink lg:border-transparent lg:bg-transparent'}`
                    }}
                    aria-current={tool.id === t.id ? 'page' : undefined}
                  >
                    {t.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0 animate-rise" key={tool.id}>
            {tool.render()}
          </div>
        </div>
      )}
    </>
  )
}
