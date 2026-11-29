import { Bookmark, ChevronRight, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { PageHeader } from '../../components/shared/PageHeader'
import { lectures, modules, questions } from '../../content'
import { incorrectQuestionIds, summarize } from '../../engines/assessmentEngine'

export default function AssessHome() {
  const { progress } = useApp()
  const summary = summarize(questions, lectures.map((l) => l.id), progress.assessmentAttempts)
  const incorrect = incorrectQuestionIds(progress.assessmentAttempts).length
  const bookmarks = progress.bookmarkedQuestions.length

  return (
    <>
      <PageHeader title="Assess" />
      <div className="@container space-y-6">
        <Link
          to="/assess/quiz/comprehensive"
          className="flex min-h-20 items-center gap-4 rounded-(--radius-card) bg-assess p-5 text-on-accent transition-opacity hover:opacity-95"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-bold">Knowledge Check</span>
            <span className="block text-sm opacity-90">10 questions across all modules</span>
          </span>
          <ChevronRight className="size-6 shrink-0" aria-hidden="true" />
        </Link>

        <section aria-labelledby="modq">
          <h2 id="modq" className="mb-3 text-sm font-semibold uppercase tracking-wider text-ink-muted">
            Module quizzes
          </h2>
          <ol className="grid gap-3 @min-[620px]:grid-cols-2">
            {lectures.map((l, i) => {
              const s = summary[i]
              const short = modules.find((m) => m.id === l.id)?.short ?? l.title
              return (
                <li key={l.id}>
                  <Link
                    to={`/assess/quiz/${l.id}`}
                    className="flex min-h-16 items-center gap-4 rounded-(--radius-card) border border-line bg-surface-raised p-4 transition-colors hover:border-assess"
                  >
                    <span className="tabular grid size-10 shrink-0 place-items-center rounded-full bg-assess-soft font-bold text-assess">{i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink">{short}</span>
                      <span className="tabular block text-sm text-ink-muted">
                        3 questions{s.attempted ? ` · ${s.correct}/${s.attempted} correct so far` : ''}
                      </span>
                    </span>
                    <ChevronRight className="size-5 shrink-0 text-ink-muted" aria-hidden="true" />
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>

        {(incorrect > 0 || bookmarks > 0) && (
          <div className="flex flex-wrap gap-2">
            {incorrect > 0 && (
              <Link to="/assess/quiz/review" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface-raised px-4 text-sm font-semibold text-ink hover:border-ink-muted">
                <RotateCcw className="size-4" aria-hidden="true" /> Review incorrect ({incorrect})
              </Link>
            )}
            {bookmarks > 0 && (
              <Link to="/assess/quiz/bookmarks" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface-raised px-4 text-sm font-semibold text-ink hover:border-ink-muted">
                <Bookmark className="size-4" aria-hidden="true" /> Bookmarks ({bookmarks})
              </Link>
            )}
          </div>
        )}

        <p className="text-xs text-ink-muted">
          Formative only, saved in this browser. Not a certification or a validated measure of bias awareness. Questions are drafts
          awaiting faculty review.
        </p>
      </div>
    </>
  )
}
