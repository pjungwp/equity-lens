import { BookOpen, ChevronRight, ClipboardCheck, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { modules, toolAreas } from '../content/curriculum'
import { toolIcons } from '../content/stageStyles'

const sections = [
  { to: '/learn', title: 'Learn', detail: '5 mini-lectures', icon: BookOpen, tone: 'bg-learn', soft: 'bg-learn-soft text-learn' },
  { to: '/assess', title: 'Assess', detail: 'Test your knowledge', icon: ClipboardCheck, tone: 'bg-assess', soft: 'bg-assess-soft text-assess' },
  { to: '/apply', title: 'Apply', detail: 'Practical equity tools', icon: Wrench, tone: 'bg-apply', soft: 'bg-apply-soft text-apply' },
]

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length

  return (
    <div className="@container space-y-6">
      <h1 className="sr-only">Equity Lens: AI and health equity</h1>

      <nav aria-label="Sections">
        <ul className="grid gap-3 @min-[600px]:grid-cols-3">
          {sections.map((s) => {
            const Icon = s.icon
            return (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className="group relative flex min-h-20 items-center gap-4 overflow-hidden rounded-(--radius-card) border border-line bg-surface-raised p-4 shadow-soft transition-colors hover:border-ink-muted @min-[600px]:min-h-36 @min-[600px]:flex-col @min-[600px]:items-start @min-[600px]:justify-between"
                >
                  <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1 ${s.tone} @min-[600px]:inset-x-0 @min-[600px]:top-0 @min-[600px]:bottom-auto @min-[600px]:h-1 @min-[600px]:w-auto`} />
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${s.soft}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-bold text-ink">{s.title}</span>
                    <span className="block text-sm text-ink-muted">{s.detail}</span>
                  </span>
                  <ChevronRight className="size-5 text-ink-muted @min-[600px]:hidden" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <Link to="/learn" className="flex items-center gap-3 rounded-(--radius-card) border border-line bg-surface-raised px-4 py-3 hover:border-ink-muted">
        <span className="text-sm font-semibold text-ink">Your progress</span>
        <span
          className="h-2 flex-1 rounded-full bg-surface-muted"
          role="progressbar"
          aria-label="Modules completed"
          aria-valuemin={0}
          aria-valuemax={modules.length}
          aria-valuenow={done}
        >
          <span className="block h-2 rounded-full bg-learn" style={{ width: `${(done / modules.length) * 100}%` }} />
        </span>
        <span className="tabular text-sm text-ink-muted">
          {done} / {modules.length} modules
        </span>
      </Link>

      <section aria-labelledby="tools-title">
        <h2 id="tools-title" className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Quick tools
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(140px,100%),1fr))] gap-3">
          {toolAreas.map((area) => {
            const Icon = toolIcons[area.id]
            return (
              <li key={area.id}>
                <Link
                  to={`/apply/${area.id}`}
                  className="flex h-full min-h-24 flex-col gap-2 rounded-(--radius-card) border border-line bg-surface-raised p-4 transition-colors hover:border-apply"
                >
                  <Icon className="size-5 text-apply" aria-hidden="true" />
                  <span className="font-semibold text-ink">{area.title}</span>
                  <span className="text-sm text-ink-muted">{area.tagline}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <nav aria-label="More" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {[
          ['/evidence', 'References'],
          ['/article', 'Article'],
          ['/about', 'About'],
        ].map(([to, label]) => (
          <Link key={to} to={to} className="inline-flex min-h-11 items-center font-medium text-primary underline-offset-4 hover:underline">
            {label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
