import { CheckCircle2, ChevronRight, Circle, CircleDot } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { PageHeader } from '../../components/shared/PageHeader'
import { lectures, modules } from '../../content'

export default function LectureList() {
  const { progress } = useApp()
  const done = lectures.filter((l) => progress.completedModules.includes(l.id)).length
  return (
    <>
      <PageHeader title="Learn" meta={`${done} of ${lectures.length} completed`} />
      <ol className="grid gap-3 min-[900px]:grid-cols-2">
        {lectures.map((lec, i) => {
          const outline = modules.find((m) => m.id === lec.id)
          const complete = progress.completedModules.includes(lec.id)
          const last = progress.lastVisitedScreen[lec.id]
          const lastIdx = lec.screens.findIndex((s) => s.id === last)
          const startScreen = last && !complete ? last : lec.screens[0].id
          const Status = complete ? CheckCircle2 : lastIdx > 0 ? CircleDot : Circle
          const status = complete ? 'Completed' : lastIdx > 0 ? `In progress, screen ${lastIdx + 1}` : 'Not started'
          return (
            <li key={lec.id}>
              <Link
                to={`/learn/${lec.id}/${startScreen}`}
                className="flex min-h-20 items-center gap-4 rounded-(--radius-card) border border-line bg-surface-raised p-4 transition-colors hover:border-learn"
              >
                <span className="tabular grid size-10 shrink-0 place-items-center rounded-full bg-learn-soft font-bold text-learn">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{outline?.short ?? lec.title}</span>
                  <span className="block text-sm text-ink-muted">
                    {outline?.tagline} · {lec.estimatedMinutes} min
                  </span>
                </span>
                <Status className={`size-5 shrink-0 ${complete ? 'text-learn' : 'text-ink-muted'}`} aria-label={status} />
                <ChevronRight className="size-5 shrink-0 text-ink-muted" aria-hidden="true" />
              </Link>
            </li>
          )
        })}
      </ol>
      <p className="mt-4 text-xs text-ink-muted">Adapted from the NMA lecture “AI and Systemic Bias.” Draft content awaiting faculty review.</p>
    </>
  )
}
