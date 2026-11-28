import { ArrowLeft, ArrowRight, CheckCircle2, PauseCircle } from 'lucide-react'
import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { Markdown } from '../../components/shared/Markdown'
import { DraftBadge } from '../../components/shared/Notice'
import { ReferenceList } from '../../components/shared/ReferenceList'
import { getLecture, lectures, toolAreas } from '../../content'
import { demos } from './demos'

const btn =
  'inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition disabled:opacity-40 disabled:pointer-events-none'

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
        <Link to="/learn" className="text-ink-muted underline underline-offset-2 hover:text-ink">
          Learn
        </Link>
        <span className="text-ink-muted"> / </span>
        <span className="text-ink">
          Module {moduleNumber}: {lecture.title}
        </span>
      </nav>

      <div className="mb-8">
        <div className="flex items-center justify-between gap-3 text-xs text-ink-muted">
          <span className="tabular">
            Screen {index + 1} of {total}
          </span>
          <DraftBadge status={lecture.reviewStatus} />
        </div>
        <div
          className="mt-2 flex gap-1.5"
          role="progressbar"
          aria-label="Module progress"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          {lecture.screens.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= index ? 'bg-learn' : 'bg-line'}`}
            />
          ))}
        </div>
      </div>

      <div key={screen.id} className="animate-rise">
        {index === 0 && (
          <header className="mb-8 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-end">
            <span className="tabular font-serif text-7xl leading-none text-assess sm:text-8xl" aria-hidden="true">
              {String(moduleNumber).padStart(2, '0')}
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Module {moduleNumber}</p>
              <p className="font-serif text-2xl text-ink">{lecture.title}</p>
              <p className="mt-1 text-ink-muted">{lecture.description}</p>
            </div>
          </header>
        )}

        {index === 0 && (
          <div className="mb-8 rounded-(--radius-card) bg-learn-soft p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-learn">Learning objectives</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink">
              {lecture.learningObjectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
          </div>
        )}

        <h1 id="screen-title" className="text-3xl leading-tight text-ink sm:text-4xl">
          {screen.title}
        </h1>
        <Markdown source={screen.contentMarkdown} className="mt-5 text-lg leading-relaxed text-ink" />

        {Demo && (
          <div className="mt-8">
            <Demo />
          </div>
        )}

        {screen.pauseAndReflect && (
          <aside className="mt-8 rounded-(--radius-card) border-l-4 border-assess bg-assess-soft p-5" aria-label="Pause and reflect">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-assess">
              <PauseCircle className="size-4" aria-hidden="true" /> Pause and reflect
            </p>
            <p className="mt-2 font-serif text-xl leading-snug text-ink">{screen.pauseAndReflect}</p>
            <p className="mt-2 text-sm text-ink-muted">Take a moment before you continue. Nothing you think here is recorded.</p>
          </aside>
        )}

        {screen.keyTakeaway && (
          <figure className="mt-8 border-y border-line py-6" aria-label="Key takeaway">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-learn">Key takeaway</p>
            <blockquote className="mt-2 font-serif text-2xl leading-snug text-ink italic">{screen.keyTakeaway}</blockquote>
          </figure>
        )}
      </div>

      <div className="mt-6">
        <ReferenceList ids={screen.referenceIds} />
      </div>

      {isLast && (
        <section className="mt-8 rounded-(--radius-card) border border-line bg-surface shadow-soft p-5" aria-labelledby="finish-title">
          <h2 id="finish-title" className="font-semibold text-ink">
            {completed ? 'Module completed' : 'Finish this module'}
          </h2>
          {!completed ? (
            <button type="button" onClick={complete} className={`${btn} mt-3 bg-learn text-on-accent`}>
              <CheckCircle2 className="size-4" aria-hidden="true" /> Mark module complete
            </button>
          ) : (
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-learn">
              <CheckCircle2 className="size-4" aria-hidden="true" /> Saved in this browser.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={`/assess/quiz/${lecture.id}`} className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}>
              Take the knowledge check
            </Link>
            {lecture.relatedToolIds.map((tid) => {
              const area = toolAreas.find((a) => a.id === tid)
              return area ? (
                <Link key={tid} to={`/apply/${tid}`} className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}>
                  Try {area.title}
                </Link>
              ) : null
            })}
            {nextModule && (
              <Link
                to={`/learn/${nextModule.id}/${nextModule.screens[0].id}`}
                className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}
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
          className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> Back
        </button>
        {!isLast && (
          <button type="button" onClick={() => go(index + 1)} className={`${btn} bg-learn text-on-accent`}>
            Next <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </nav>
    </article>
  )
}
