import { ArrowRight, Bookmark, BookmarkCheck, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { DraftBadge } from '../../components/shared/Notice'
import { ReferenceList } from '../../components/shared/ReferenceList'
import { getLecture, getQuestion, lectures, modules, questions } from '../../content'
import {
  incorrectQuestionIds,
  isCorrect,
  selectComprehensive,
  selectQuestions,
  withShuffledOptions,
} from '../../engines/assessmentEngine'
import type { AssessmentQuestion } from '../../types/schemas'

const btn = 'inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition disabled:opacity-40 disabled:pointer-events-none'
const moduleIds = lectures.map((l) => l.id)

type Mode = { kind: 'module'; moduleId: string } | { kind: 'comprehensive' } | { kind: 'review' } | { kind: 'bookmarks' }

function titleFor(mode: Mode) {
  switch (mode.kind) {
    case 'module':
      return `Quiz: ${modules.find((m) => m.id === mode.moduleId)?.short ?? ''}`
    case 'comprehensive':
      return 'Knowledge Check'
    case 'review':
      return 'Review incorrect'
    case 'bookmarks':
      return 'Bookmarks'
  }
}

export default function QuizPlayer() {
  const { quizId = '' } = useParams()
  const mode: Mode | null =
    quizId === 'comprehensive'
      ? { kind: 'comprehensive' }
      : quizId === 'review'
        ? { kind: 'review' }
        : quizId === 'bookmarks'
          ? { kind: 'bookmarks' }
          : getLecture(quizId)
            ? { kind: 'module', moduleId: quizId }
            : null
  if (!mode) return <Navigate to="/assess" replace />
  return <Quiz key={quizId} mode={mode} />
}

function Quiz({ mode }: { mode: Mode }) {
  const { progress, updateProgress } = useApp()
  const [round, setRound] = useState(0)

  // Questions are drawn once per round so answers don't reshuffle on re-render.
  const set = useMemo<AssessmentQuestion[]>(() => {
    const attempts = progress.assessmentAttempts
    let qs: AssessmentQuestion[]
    if (mode.kind === 'module') qs = selectQuestions(questions.filter((q) => q.moduleId === mode.moduleId), 3, attempts)
    else if (mode.kind === 'comprehensive') qs = selectComprehensive(questions, moduleIds, 10, attempts)
    else if (mode.kind === 'review') qs = incorrectQuestionIds(attempts).map(getQuestion).filter((q) => q !== undefined)
    else qs = progress.bookmarkedQuestions.map(getQuestion).filter((q) => q !== undefined)
    return qs.map((q) => withShuffledOptions(q))
  }, [round])

  const [index, setIndex] = useState(0)
  const [draft, setDraft] = useState<string | null>(null)
  // The option submitted for each question in this round (null = not yet answered).
  const [answers, setAnswers] = useState<(string | null)[]>([])
  const [finished, setFinished] = useState(false)

  if (set.length === 0) {
    return (
      <div className="max-w-3xl">
        <h1 className="text-2xl font-bold text-ink">{titleFor(mode)}</h1>
        <p className="mt-3 text-ink-muted">
          {mode.kind === 'review' ? 'You have no incorrect answers to review.' : 'You have no bookmarked questions yet.'}
        </p>
        <Link to="/assess" className={`${btn} mt-4 border border-line text-ink`}>
          Back to Assess
        </Link>
      </div>
    )
  }

  const results = set.map((q, i) => answers[i] != null && isCorrect(q, answers[i]!))
  if (finished) {
    const score = results.filter(Boolean).length
    // One obvious next action after every quiz.
    const modIdx = mode.kind === 'module' ? lectures.findIndex((l) => l.id === mode.moduleId) : -1
    const nextLec = modIdx >= 0 ? lectures[modIdx + 1] : undefined
    const next =
      mode.kind === 'module'
        ? nextLec
          ? { to: `/learn/${nextLec.id}/${nextLec.screens[0].id}`, label: `Continue to Module ${modIdx + 2}`, tone: 'bg-learn' }
          : { to: '/assess/quiz/comprehensive', label: 'Take the full Knowledge Check', tone: 'bg-assess' }
        : mode.kind === 'comprehensive'
          ? { to: '/#apply', label: 'Explore practical tools', tone: 'bg-apply' }
          : null
    const answered = answers.filter((a) => a != null).length
    const byObjective = modules
      .map((m) => {
        const idx = set.map((q, i) => (q.moduleId === m.id ? i : -1)).filter((i) => i >= 0)
        return { m, total: idx.length, correct: idx.filter((i) => results[i]).length }
      })
      .filter((r) => r.total > 0)
    return (
      <div className="max-w-3xl" aria-live="polite">
        <h1 className="text-2xl font-bold text-ink">{titleFor(mode)}: results</h1>
        <p className="tabular mt-3 text-4xl font-bold text-ink">
          {score}
          <span className="text-2xl text-ink-muted"> of {set.length} correct</span>
        </p>
        {answered < set.length && <p className="mt-1 text-sm text-ink-muted">{set.length - answered} not answered.</p>}
        <p className="mt-2 text-sm text-ink-muted">
          A formative check for your own learning, saved only in this browser. It is not a certification of AI competence or a
          validated measure of bias awareness.
        </p>
        <section aria-labelledby="mastery-title" className="mt-8 rounded-(--radius-card) border border-line bg-surface p-5 ">
          <h2 id="mastery-title" className="text-lg font-semibold text-ink">
            Mastery by learning objective
          </h2>
          <ul className="mt-4 space-y-4">
            {byObjective.map(({ m, total, correct }) => (
              <li key={m.id}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-ink">
                    <span className="font-semibold">Module {m.number}.</span> {m.objective}
                  </span>
                  <span className="tabular shrink-0 text-sm font-semibold text-ink">
                    {correct}/{total}
                  </span>
                </div>
                <div
                  className="mt-1.5 h-2 rounded-full bg-surface-muted"
                  role="progressbar"
                  aria-label={`Module ${m.number} objective: ${correct} of ${total} correct`}
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={correct}
                >
                  <div className="h-2 rounded-full bg-learn transition-[width] duration-700" style={{ width: `${(correct / total) * 100}%` }} />
                </div>
                {correct < total && (
                  <Link to={`/learn/${m.id}`} className="mt-1 inline-block text-sm font-medium text-primary underline">
                    Revisit {m.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
        <h2 className="mt-8 text-lg font-semibold text-ink">Questions</h2>
        <ul className="mt-3 space-y-2">
          {set.map((q, i) => (
            <li key={q.id} className="flex gap-2 text-sm text-ink">
              {results[i] ? (
                <CheckCircle2 className="size-5 shrink-0 text-learn" aria-label="Correct" />
              ) : (
                <XCircle className="size-5 shrink-0 text-apply" aria-label={answers[i] == null ? 'Not answered' : 'Incorrect'} />
              )}
              <span>{q.stem}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {next && (
            <Link to={next.to} className={`${btn} ${next.tone} text-on-accent`}>
              {next.label} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setRound((r) => r + 1)
              setIndex(0)
              setDraft(null)
              setAnswers([])
              setFinished(false)
            }}
            className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}
          >
            <RotateCcw className="size-4" aria-hidden="true" /> Retake with different questions
          </button>
          <Link to="/assess" className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}>
            Back to Assess
          </Link>
        </div>
      </div>
    )
  }

  const q = set[index]
  const submitted = answers[index] != null
  const selected = submitted ? answers[index]! : draft
  const setSelected = setDraft
  const go = (i: number) => {
    setIndex(i)
    setDraft(null)
  }
  const allAnswered = set.every((_, i) => answers[i] != null)
  const nextUnanswered = set.findIndex((_, i) => i > index && answers[i] == null)
  const bookmarked = progress.bookmarkedQuestions.includes(q.id)
  const correctNow = submitted && selected !== null && isCorrect(q, selected)
  const remediationModule = getLecture(q.moduleId)
  const remediation = remediationModule?.screens.find((s) => s.id === q.remediationScreenId)

  const submit = () => {
    if (!selected) return
    const correct = isCorrect(q, selected)
    setAnswers((a) => {
      const next = [...a]
      next[index] = selected
      return next
    })
    updateProgress((p) => ({
      ...p,
      assessmentAttempts: [
        ...p.assessmentAttempts,
        { questionId: q.id, selectedOptionId: selected, correct, timestamp: new Date().toISOString() },
      ],
    }))
  }

  const toggleBookmark = () =>
    updateProgress((p) => ({
      ...p,
      bookmarkedQuestions: bookmarked ? p.bookmarkedQuestions.filter((id) => id !== q.id) : [...p.bookmarkedQuestions, q.id],
    }))

  const correctOption = q.options.find((o) => o.id === q.correctOptionId)!
  const distractors = q.options.filter((o) => o.id !== q.correctOptionId)
  const letterOf = (id: string) => String.fromCharCode(65 + q.options.findIndex((o) => o.id === id))

  return (
    <div className="@container">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <nav aria-label="Breadcrumb">
          <Link to="/assess" className="text-ink-muted underline underline-offset-2 hover:text-ink">
            Assess
          </Link>
          <span className="text-ink-muted"> / </span>
          <span className="text-ink">{titleFor(mode)}</span>
        </nav>
        <DraftBadge status={q.reviewStatus} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Question navigator">
          <ol className="flex flex-wrap gap-1.5">
            {set.map((item, i) => {
              const a = answers[i]
              const state = a == null ? 'unanswered' : isCorrect(item, a) ? 'correct' : 'incorrect'
              const tone =
                state === 'correct'
                  ? 'bg-learn text-on-accent border-learn'
                  : state === 'incorrect'
                    ? 'bg-apply text-on-accent border-apply'
                    : 'bg-surface-raised text-ink border-line'
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === index ? 'step' : undefined}
                    aria-label={`Question ${i + 1}, ${state}`}
                    className={`tabular grid size-11 place-items-center rounded-full border text-sm font-semibold transition-colors ${tone} ${i === index ? 'ring-2 ring-assess ring-offset-2 ring-offset-surface-muted' : ''}`}
                  >
                    {i + 1}
                  </button>
                </li>
              )
            })}
          </ol>
        </nav>
        <span className="tabular text-sm font-semibold text-assess">
          {index + 1} / {set.length}
        </span>
      </div>

      <div className={`mt-6 grid gap-6 ${submitted ? '@min-[820px]:grid-cols-2 @min-[820px]:items-start' : ''}`}>
        <form
          key={q.id}
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
          className="min-w-0 max-w-[70ch] animate-fade"
        >
          <fieldset disabled={submitted}>
            <legend className="text-lg leading-snug font-semibold text-ink min-[600px]:text-xl">{q.stem}</legend>
            <div className="mt-4 space-y-2">
              {q.options.map((o, i) => {
                const letter = String.fromCharCode(65 + i)
                const state = !submitted
                  ? selected === o.id
                    ? 'border-assess bg-assess-soft'
                    : 'border-line bg-surface-raised'
                  : o.id === q.correctOptionId
                    ? 'border-learn bg-learn-soft'
                    : o.id === selected
                      ? 'border-apply bg-apply-soft'
                      : 'border-line bg-surface-raised opacity-75'
                return (
                  <label key={o.id} className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${state}`}>
                    <input
                      type="radio"
                      name="answer"
                      value={o.id}
                      checked={selected === o.id}
                      onChange={() => setSelected(o.id)}
                      className="mt-1 accent-[var(--el-assess)]"
                    />
                    <span className="text-ink">
                      <span className="font-semibold">{letter}.</span> {o.text}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
          {!submitted && (
            <button type="submit" disabled={!selected} className={`${btn} mt-5 bg-assess text-on-accent`}>
              Submit answer
            </button>
          )}
        </form>

        {submitted && (
          <section aria-label="Feedback" className="min-w-0 animate-fade space-y-4 @min-[820px]:sticky @min-[820px]:top-24" aria-live="polite">
            <p className={`flex items-center gap-2 text-lg font-bold ${correctNow ? 'text-learn' : 'text-apply'}`}>
              {correctNow ? <CheckCircle2 className="size-5" aria-hidden="true" /> : <XCircle className="size-5" aria-hidden="true" />}
              {correctNow ? 'Correct' : 'Not quite'}
            </p>
            <div className="rounded-(--radius-card) border border-line bg-surface-raised p-4 text-ink">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-assess">Explanation</h2>
              <p className="mt-2">
                <span className="font-semibold">{letterOf(correctOption.id)}. </span>
                {correctOption.rationale}
              </p>
              <p className="mt-3 rounded-lg bg-highlight/40 p-3 text-sm">
                <span className="font-semibold">Teaching pearl: </span>
                {q.teachingPearl}
              </p>
            </div>
            <details className="rounded-(--radius-card) border border-line bg-surface-raised">
              <summary className="flex min-h-11 cursor-pointer items-center px-4 text-sm font-semibold text-ink">Why not the others</summary>
              <ul className="space-y-2 border-t border-line px-4 py-3 text-sm text-ink">
                {distractors.map((o) => (
                  <li key={o.id}>
                    <span className="font-semibold">{letterOf(o.id)}. </span>
                    {o.rationale}
                  </li>
                ))}
              </ul>
            </details>
            {remediation && remediationModule && (
              <p className="text-sm">
                <Link to={`/learn/${remediationModule.id}/${remediation.id}`} className="font-medium text-primary underline">
                  Review: {remediation.title}
                </Link>
              </p>
            )}
            <ReferenceList ids={q.referenceIds} />
          </section>
        )}
      </div>

      <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-line pt-4">
        <button
          type="button"
          onClick={toggleBookmark}
          aria-pressed={bookmarked}
          className={`${btn} border border-line bg-surface-raised text-ink hover:border-ink-muted`}
        >
          {bookmarked ? <BookmarkCheck className="size-4" aria-hidden="true" /> : <Bookmark className="size-4" aria-hidden="true" />}
          {bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
        {submitted && (
          <button
            type="button"
            onClick={() => {
              if (allAnswered) setFinished(true)
              else go(nextUnanswered >= 0 ? nextUnanswered : set.findIndex((_, i) => answers[i] == null))
            }}
            className={`${btn} bg-primary text-on-accent`}
          >
            {allAnswered ? 'See results' : 'Next question'} <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}
