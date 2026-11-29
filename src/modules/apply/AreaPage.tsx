import { ChevronDown, Info } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { InDevelopment } from '../../components/shared/Notice'
import { toolAreas } from '../../content'
import { areaTone, toolIcons } from '../../content/stageStyles'
import { AiTip } from './AiTip'
import { toolRegistry } from './registry'

const HOW_KEY = 'el-howto-open'
function readHow() {
  try {
    return localStorage.getItem(HOW_KEY) !== '0'
  } catch {
    return true
  }
}

/** Opens the area's first tool immediately; other tools are one tap away. */
export default function AreaPage() {
  const [howOpen, setHowOpen] = useState(readHow)
  const setHow = (open: boolean) => {
    setHowOpen(open)
    try {
      localStorage.setItem(HOW_KEY, open ? '1' : '0')
    } catch {
      /* storage unavailable: keep the choice for this visit only */
    }
  }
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
            <div className="min-w-0 flex-1">
              <h1 className="text-xl font-bold text-ink min-[600px]:text-2xl">{tool.title}</h1>
              <details className="text-sm text-ink-muted">
                <summary className="inline-flex min-h-8 cursor-pointer items-center gap-1">
                  <Info className="size-4" aria-hidden="true" /> About this tool
                </summary>
                <p className="max-w-[70ch]">{tool.description}</p>
              </details>
            </div>
          </header>
          <details
            open={howOpen}
            onToggle={(e) => setHow(e.currentTarget.open)}
            className={`group mb-4 rounded-(--radius-card) ${tone.soft}`}
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-3 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
              <Info className={`size-4 ${tone.text}`} aria-hidden="true" />
              How to use
              <ChevronDown className="ml-auto size-4 text-ink-muted transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="px-3 pb-3">
              <ol className="grid gap-2 text-sm text-ink @min-[760px]:grid-cols-3">
                {tool.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold text-on-accent ${tone.solid}`} aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
              {tool.id !== 'prompt-builder' && (
                <div className="mt-2.5 border-t border-black/10 pt-2.5">
                  <AiTip toneText={tone.text} />
                </div>
              )}
            </div>
          </details>
          <div className="min-w-0" key={tool.id}>
            {tool.render()}
          </div>
        </>
      )}
    </div>
  )
}
