import { ArrowLeft, ArrowRight, CheckCircle2, PauseCircle } from 'lucide-react'
import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { Markdown } from '../../components/shared/Markdown'
import { DraftBadge } from '../../components/shared/Notice'
import { ReferenceList } from '../../components/shared/ReferenceList'
import { getLecture, lectures, modules, toolAreas } from '../../content'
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

  const short = modules.find((m) => m.id === lecture.id)?.short ?? lecture.title
  const aside = screen.keyTakeaway || screen.pauseAndReflect || screen.referenceIds.length > 0

  return (
    <article aria-labelledby="screen-title" className="@container">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-sm">
        <nav aria-label="Breadcrumb">
          <Link to="/learn" className="text-ink-muted underline underline-offset-2 hover:text-ink">
            Learn
          </Link>
          <span className="text-ink-muted"> / </span>
          <span className="text-ink">
            {moduleNumber}. {short}
          </span>
        </nav>
        <DraftBadge status={lecture.reviewStatus} />
      </div>

      <div className="mb-6 flex items-center gap-3">
        <div
          className="flex flex-1 gap-1"
          role="progressbar"
          aria-label="Module progress"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={index + 1}
        >
          {lecture.screens.map((s, i) => (
            <span key={s.id} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= index ? 'bg-learn' : 'bg-line'}`} />
          ))}
        </div>
        <span className="tabular text-xs text-ink-muted">
          {index + 1} / {total}
        </span>
      </div>

      <div key={screen.id} className={`grid animate-fade gap-6 ${aside ? '@min-[820px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]' : ''}`}>
        <div className="min-w-0 max-w-[70ch]">
          <h1 id="screen-title" className="prose-serif text-2xl leading-tight font-semibold text-ink min-[600px]:text-3xl">
            {screen.title}
          </h1>
          {index === 0 && (
            <details className="mt-3 rounded-(--radius-card) bg-learn-soft px-4 py-2 text-sm">
              <summary className="min-h-9 cursor-pointer content-center font-semibold text-learn">Objectives</summary>
              <ul className="mt-1 mb-2 list-disc space-y-1 pl-5 text-ink">
                {lecture.learningObjectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </details>
          )}
          <Markdown source={screen.contentMarkdown} className="mt-4 text-[1.05rem] leading-relaxed text-ink" />
          {Demo && (
            <div className="mt-6">
              <Demo />
            </div>
          )}
        </div>

        {aside && (
          <aside className="min-w-0 space-y-4 @min-[820px]:sticky @min-[820px]:top-24 @min-[820px]:self-start" aria-label="Key points">
            {screen.keyTakeaway && (
              <figure className="rounded-(--radius-card) border-l-4 border-learn bg-surface-raised p-4" aria-label="Key takeaway">
                <p className="text-xs font-semibold uppercase tracking-wider text-learn">Key takeaway</p>
                <blockquote className="prose-serif mt-1.5 text-lg leading-snug text-ink">{screen.keyTakeaway}</blockquote>
              </figure>
            )}
            {screen.pauseAndReflect && (
              <div className="rounded-(--radius-card) border-l-4 border-highlight bg-apply-soft/50 p-4" aria-label="Pause and reflect" role="note">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-apply">
                  <PauseCircle className="size-4" aria-hidden="true" /> Pause and reflect
                </p>
                <p className="mt-1.5 text-ink">{screen.pauseAndReflect}</p>
              </div>
            )}
            {screen.referenceIds.length > 0 && <ReferenceList ids={screen.referenceIds} />}
          </aside>
        )}
      </div>

      {isLast && (
        <section className="mt-8 rounded-(--radius-card) border border-line bg-surface-raised p-5" aria-labelledby="finish-title" aria-live="polite">
          {!completed ? (
            <>
              <h2 id="finish-title" className="font-semibold text-ink">
                Finish module
              </h2>
              <button type="button" onClick={complete} className={`${btn} mt-3 bg-primary text-on-accent`}>
                <CheckCircle2 className="size-4" aria-hidden="true" /> Mark complete
              </button>
            </>
          ) : (
            <>
              <p className="flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-learn uppercase">
                <CheckCircle2 className="size-4" aria-hidden="true" /> Saved in this browser
              </p>
              <h2 id="finish-title" className="mt-1 text-xl font-bold text-ink">
                Module {moduleNumber} complete
              </h2>
              <p className="text-ink-muted">{short}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Link to={`/assess/quiz/${lecture.id}`} className={`${btn} bg-assess text-on-accent`}>
                  Take the knowledge check <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                {nextModule ? (
                  <Link to={`/learn/${nextModule.id}/${nextModule.screens[0].id}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
                    Or continue to Module {moduleNumber + 1}
                  </Link>
                ) : (
                  <Link to="/assess/quiz/comprehensive" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
                    Or take the full Knowledge Check
                  </Link>
                )}
              </div>
              {lecture.relatedToolIds.length > 0 && (
                <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-ink-muted">
                  Practice it:
                  {lecture.relatedToolIds.map((tid) => {
                    const area = toolAreas.find((a) => a.id === tid)
                    return area ? (
                      <Link key={tid} to={`/apply/${tid}`} className="inline-flex min-h-11 items-center font-semibold text-apply underline underline-offset-4">
                        {area.title}
                      </Link>
                    ) : null
                  })}
                </p>
              )}
            </>
          )}
        </section>
      )}

      <nav aria-label="Screen navigation" className="mt-8 flex justify-between gap-3 border-t border-line pt-4">
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}>
          <ArrowLeft className="size-4" aria-hidden="true" /> Previous
        </button>
        {!isLast && (
          <button type="button" onClick={() => go(index + 1)} className={`${btn} bg-primary text-on-accent`}>
            Next <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </nav>
    </article>
  )
}
