import { Link } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { Card } from '../../components/cards/Card'
import { Meter } from '../../components/shared/Controls'
import { SafetyNote } from '../../components/shared/Notice'
import { PageHeader } from '../../components/shared/PageHeader'
import { lectures, questions } from '../../content'
import { incorrectQuestionIds, summarize } from '../../engines/assessmentEngine'

const btn = 'inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold transition'

export default function AssessHome() {
  const { progress } = useApp()
  const summary = summarize(questions, lectures.map((l) => l.id), progress.assessmentAttempts)
  const incorrect = incorrectQuestionIds(progress.assessmentAttempts).length
  const bookmarks = progress.bookmarkedQuestions.length

  return (
    <>
      <PageHeader eyebrow="Stage 02" title="Assess">
        Formative multiple-choice questions with an explanation for every answer option. Take a three-question check for
        any module, or a ten-question assessment across all five.
      </PageHeader>
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-(--radius-card) bg-hero p-5 text-hero-ink shadow-soft md:col-span-1">
            <h2 className="text-2xl">Comprehensive assessment</h2>
            <p className="mt-1 text-sm opacity-90">Ten questions, balanced across the five modules.</p>
            <Link to="/assess/quiz/comprehensive" className={`${btn} mt-4 bg-hero-accent text-forest`}>
              Start assessment
            </Link>
          </div>
          <Card>
            <h2 className="text-xl text-ink">Review incorrect answers</h2>
            <p className="mt-1 text-sm text-ink-muted">
              {incorrect ? `${incorrect} question${incorrect === 1 ? '' : 's'} to revisit.` : 'Nothing to review yet.'}
            </p>
            {incorrect > 0 && (
              <Link to="/assess/quiz/review" className={`${btn} mt-4 border border-line text-ink hover:border-ink-muted`}>
                Review now
              </Link>
            )}
          </Card>
          <Card>
            <h2 className="text-xl text-ink">Bookmarked questions</h2>
            <p className="mt-1 text-sm text-ink-muted">{bookmarks ? `${bookmarks} saved.` : 'Bookmark questions as you go.'}</p>
            {bookmarks > 0 && (
              <Link to="/assess/quiz/bookmarks" className={`${btn} mt-4 border border-line text-ink hover:border-ink-muted`}>
                Open bookmarks
              </Link>
            )}
          </Card>
        </div>

        <section aria-labelledby="modules-title">
          <h2 id="modules-title" className="mb-4 text-2xl text-ink">
            Module knowledge checks and your progress
          </h2>
          <ol className="grid gap-3 md:grid-cols-2">
            {lectures.map((l, i) => {
              const s = summary[i]
              return (
                <li key={l.id}>
                  <Card className="h-full">
                    <p className="text-xs font-semibold uppercase tracking-wider text-assess">Module {i + 1}</p>
                    <h3 className="mt-1 font-semibold text-ink">{l.title}</h3>
                    <div className="mt-3">
                      <Meter
                        label={`${s.attempted} of ${s.total} questions answered`}
                        value={s.attempted ? s.correct / s.attempted : 0}
                        display={s.attempted ? `${s.correct} correct` : '—'}
                        tone="bg-assess"
                      />
                    </div>
                    <Link to={`/assess/quiz/${l.id}`} className={`${btn} mt-4 border border-line text-ink hover:border-ink-muted`}>
                      Take 3-question check<span className="sr-only">: {l.title}</span>
                    </Link>
                  </Card>
                </li>
              )
            })}
          </ol>
        </section>

        <SafetyNote>
          Scores are for your own learning and stay in this browser. They are not a certification of AI competence or a
          validated measure of bias awareness. All questions are drafts awaiting faculty review.
        </SafetyNote>
      </div>
    </>
  )
}
