import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react'
import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { Markdown } from '../../components/shared/Markdown'
import { DraftBadge } from '../../components/shared/Notice'
import { ReferenceList } from '../../components/shared/ReferenceList'
import { getLecture, lectures, toolAreas } from '../../content'
import { demos } from './demos'

const btn =
  'inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:opacity-40'

export default function LecturePlayer() {
  const { moduleId = '', screenId } = useParams()
  const navigate = useNavigate()
  const { progress, updateProgress } = useApp()
  const lecture = getLecture(moduleId)
  const index = lecture ? lecture.screens.findIndex((s) => s.id === screenId) : -1

  useEffect(() => {
    if (!lecture || index < 0) return
    const id = lecture.screens[index].id
    if (progress.lastVisitedScreen[lecture.id] === id) return
    updateProgress((p) => ({ ...p, lastVisitedScreen: { ...p.lastVisitedScreen, [lecture.id]: id } }))
  }, [lecture, index, progress.lastVisitedScreen, updateProgress])

  if (!lecture) return <Navigate to="/learn" replace />
  if (index < 0) return <Navigate to={`/learn/${lecture.id}/${lecture.screens[0].id}`} replace />

  const screen = lecture.screens[index]
  const total = lecture.screens.length
  const isLast = index === total - 1
  const moduleNumber = lectures.findIndex((l) => l.id === lecture.id) + 1
  const nextModule = lectures[moduleNumber]
  const completed = progress.completedModules.includes(lecture.id)
  const Demo = screen.interactiveComponentId ? demos[screen.interactiveComponentId] : undefined
  const go = (i: number) => navigate(`/learn/${lecture.id}/${lecture.screens[i].id}`)

  const complete = () => {
    if (!completed) updateProgress((p) => ({ ...p, completedModules: [...p.completedModules, lecture.id] }))
  }

  return (
    <article aria-labelledby="screen-title" className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <Link to="/learn" className="text-ink-muted hover:text-ink">
          Learn
        </Link>
        <span className="text-ink-muted"> / </span>
        <span className="text-ink">
          Module {moduleNumber}: {lecture.title}
        </span>
      </nav>

      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
          <span>
            Screen {index + 1} of {total}
          </span>
          <DraftBadge status={lecture.reviewStatus} />
        </div>
        <div
          className="mt-2 h-1.5 rounded-full bg-surface-muted"
          role="progressbar"
          aria-label="Module progress"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          <div className="h-1.5 rounded-full bg-learn" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
      </div>

      {index === 0 && (
        <div className="mb-6 rounded-2xl bg-learn-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-learn">Learning objectives</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">
            {lecture.learningObjectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      )}

      <h1 id="screen-title" className="text-2xl font-semibold text-ink">
        {screen.title}
      </h1>
      <Markdown source={screen.contentMarkdown} className="mt-4 text-ink" />

      {Demo && (
        <div className="mt-6">
          <Demo />
        </div>
      )}

      {screen.keyTakeaway && (
        <aside className="mt-6 flex gap-3 rounded-2xl border border-learn/40 bg-surface p-4" aria-label="Key takeaway">
          <Lightbulb className="mt-0.5 size-5 shrink-0 text-learn" aria-hidden="true" />
          <p className="text-ink">
            <span className="font-semibold">Key takeaway: </span>
            {screen.keyTakeaway}
          </p>
        </aside>
      )}

      <div className="mt-6">
        <ReferenceList ids={screen.referenceIds} />
      </div>

      {isLast && (
        <section className="mt-8 rounded-2xl border border-line bg-surface p-5" aria-labelledby="finish-title">
          <h2 id="finish-title" className="font-semibold text-ink">
            {completed ? 'Module completed' : 'Finish this module'}
          </h2>
          {!completed ? (
            <button type="button" onClick={complete} className={`${btn} mt-3 bg-learn text-white dark:text-[#0f1a22]`}>
              <CheckCircle2 className="size-4" aria-hidden="true" /> Mark module complete
            </button>
          ) : (
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-learn">
              <CheckCircle2 className="size-4" aria-hidden="true" /> Saved in this browser.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={`/assess/quiz/${lecture.id}`} className={`${btn} border border-line text-ink hover:bg-surface-muted`}>
              Take the knowledge check
            </Link>
            {lecture.relatedToolIds.map((tid) => {
              const area = toolAreas.find((a) => a.id === tid)
              return area ? (
                <Link key={tid} to={`/apply/${tid}`} className={`${btn} border border-line text-ink hover:bg-surface-muted`}>
                  Try {area.title}
                </Link>
              ) : null
            })}
            {nextModule && (
              <Link
                to={`/learn/${nextModule.id}/${nextModule.screens[0].id}`}
                className={`${btn} border border-line text-ink hover:bg-surface-muted`}
              >
                Next: {nextModule.title}
              </Link>
            )}
          </div>
        </section>
      )}

      <nav aria-label="Screen navigation" className="mt-8 flex justify-between gap-3 border-t border-line pt-5">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          className={`${btn} border border-line text-ink hover:bg-surface-muted`}
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Back
        </button>
        {!isLast && (
          <button type="button" onClick={() => go(index + 1)} className={`${btn} bg-learn text-white dark:text-[#0f1a22]`}>
            Next <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </nav>
    </article>
  )
}
