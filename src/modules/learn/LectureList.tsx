import { CheckCircle2, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { Card } from '../../components/cards/Card'
import { PageHeader } from '../../components/shared/PageHeader'
import { DraftBadge } from '../../components/shared/Notice'
import { lectures, modules } from '../../content'

export default function LectureList() {
  const { progress } = useApp()
  return (
    <>
      <PageHeader eyebrow="Stage 01" title="Learn">
        Five short, evidence-linked mini-lectures adapted from the NMA presentation “AI and Systemic Bias: From Bias
        Amplifier to Equity Tool.” Take them in order or jump to any module.
      </PageHeader>
      <ol className="grid gap-4 lg:grid-cols-2">
        {lectures.map((lec, i) => {
          const outline = modules.find((m) => m.id === lec.id)
          const done = progress.completedModules.includes(lec.id)
          const last = progress.lastVisitedScreen[lec.id]
          const lastIdx = lec.screens.findIndex((s) => s.id === last)
          const startScreen = last && !done ? last : lec.screens[0].id
          const cta = done ? 'Review module' : lastIdx > 0 ? `Resume at screen ${lastIdx + 1}` : 'Start module'
          return (
            <li key={lec.id}>
              <Card className="flex h-full flex-col">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-learn">Module {i + 1}</p>
                  {done ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-learn">
                      <CheckCircle2 className="size-4" aria-hidden="true" /> Completed
                    </span>
                  ) : (
                    <DraftBadge status={lec.reviewStatus} />
                  )}
                </div>
                <h2 className="mt-1 text-lg font-semibold text-ink">{lec.title}</h2>
                <p className="mt-2 text-sm text-ink-muted">{outline?.objective ?? lec.description}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                  <Clock className="size-3.5" aria-hidden="true" /> About {lec.estimatedMinutes} minutes · {lec.screens.length} screens
                </p>
                <div className="mt-auto pt-4">
                  <Link
                    to={`/learn/${lec.id}/${startScreen}`}
                    className="inline-flex min-h-11 items-center rounded-xl bg-learn px-4 text-sm font-semibold text-white dark:text-[#0f1a22]"
                  >
                    {cta}
                    <span className="sr-only">: {lec.title}</span>
                  </Link>
                </div>
              </Card>
            </li>
          )
        })}
      </ol>
    </>
  )
}
