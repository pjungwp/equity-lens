import { BookOpen, ChevronRight, ClipboardCheck, Wrench, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { modules, toolAreas } from '../content/curriculum'
import { areaTone, pillarIds, toolIcons } from '../content/stageStyles'

type Section = { to: string; title: string; detail: string; icon: LucideIcon; bg: string }
const sections: Section[] = [
  { to: '/learn', title: 'Learn', detail: 'Explore AI bias', icon: BookOpen, bg: 'bg-learn' },
  { to: '/assess', title: 'Assess', detail: 'Test yourself', icon: ClipboardCheck, bg: 'bg-assess' },
  { to: '/apply', title: 'Apply', detail: 'Put it into practice', icon: Wrench, bg: 'bg-apply' },
]

const press = 'transition duration-150 hover:brightness-[1.06] active:scale-[0.985]'

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length
  const pillars = pillarIds.map((id) => toolAreas.find((a) => a.id === id)!)
  const governance = toolAreas.find((a) => a.id === 'governance')!
  const GovIcon = toolIcons.governance

  return (
    <div className="@container space-y-7">
      <h1 className="text-xs font-bold tracking-[0.18em] text-ink-muted uppercase">
        <span className="sr-only">Equity Lens: </span>Learn. Question. Make a difference.
      </h1>

      <nav aria-label="Sections">
        <ul className="grid gap-3 @min-[620px]:grid-cols-3">
          {sections.map((s) => {
            const Icon = s.icon
            const isLearn = s.to === '/learn'
            return (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className={`relative flex h-full items-center gap-4 overflow-hidden rounded-2xl p-4 text-on-accent shadow-soft ${s.bg} ${press} @min-[620px]:min-h-44 @min-[620px]:flex-col @min-[620px]:items-start @min-[620px]:p-5`}
                >
                  {/* Soft circle shape for depth; decorative. */}
                  <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 size-36 rounded-full bg-white/10" />
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15 @min-[620px]:size-14">
                    <Icon className="size-6 @min-[620px]:size-7" aria-hidden="true" />
                  </span>
                  <span className="relative min-w-0 flex-1 @min-[620px]:mt-auto @min-[620px]:w-full">
                    <span className="block text-xl font-extrabold tracking-tight @min-[620px]:text-2xl">{s.title}</span>
                    <span className="block text-sm opacity-90">{s.detail}</span>
                    {isLearn && (
                      <span className="mt-2 flex items-center gap-2">
                        <span
                          className="h-1.5 flex-1 rounded-full bg-white/25"
                          role="progressbar"
                          aria-label="Modules completed"
                          aria-valuemin={0}
                          aria-valuemax={modules.length}
                          aria-valuenow={done}
                        >
                          <span className="block h-1.5 rounded-full bg-highlight" style={{ width: `${(done / modules.length) * 100}%` }} />
                        </span>
                        <span className="tabular text-xs font-semibold">
                          {done} / {modules.length} modules
                        </span>
                      </span>
                    )}
                  </span>
                  <ChevronRight className="relative size-5 shrink-0 opacity-80 @min-[620px]:hidden" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <section aria-labelledby="pillars-title">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 id="pillars-title" className="text-lg font-bold text-ink">
            Four pillars
          </h2>
          <span className="text-sm text-ink-muted">Your equity toolkit</span>
        </div>
        <ul className="grid grid-cols-2 gap-3 @min-[760px]:grid-cols-4">
          {pillars.map((area) => {
            const Icon = toolIcons[area.id]
            const t = areaTone[area.id]
            return (
              <li key={area.id}>
                <Link to={`/apply/${area.id}`} className={`flex h-full min-h-28 flex-col gap-2 rounded-2xl p-4 ${t.soft} ${press}`}>
                  <span className={`grid size-11 place-items-center rounded-xl bg-surface-raised ${t.text}`}>
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className={`text-base font-bold ${t.text}`}>{area.title}</span>
                  <span className="-mt-1.5 text-sm text-ink">{area.tagline}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="more-tools-title">
        <h2 id="more-tools-title" className="mb-3 text-sm font-bold tracking-wider text-ink-muted uppercase">
          Additional tools
        </h2>
        <Link
          to="/apply/governance"
          className={`flex items-center gap-3 rounded-2xl border border-line bg-surface-raised p-3 pr-4 @min-[620px]:max-w-md ${press}`}
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-ink">
            <GovIcon className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-ink">{governance.title}</span>
            <span className="block text-sm text-ink-muted">{governance.tagline}</span>
          </span>
          <ChevronRight className="size-5 shrink-0 text-ink-muted" aria-hidden="true" />
        </Link>
      </section>

      <nav aria-label="More" className="flex flex-wrap gap-x-5 border-t border-line pt-2 text-sm">
        {[
          ['/evidence', 'References'],
          ['/article', 'Article'],
          ['/about', 'About'],
        ].map(([to, label]) => (
          <Link key={to} to={to} className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline">
            {label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
