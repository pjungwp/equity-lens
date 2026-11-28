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
      return `Knowledge check: ${getLecture(mode.moduleId)?.title ?? ''}`
    case 'comprehensive':
      return 'Comprehensive assessment'
    case 'review':
      return 'Review incorrect answers'
    case 'bookmarks':
      return 'Bookmarked questions'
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
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-semibold text-ink">{titleFor(mode)}</h1>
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
    const answered = answers.filter((a) => a != null).length
    const byObjective = modules
      .map((m) => {
        const idx = set.map((q, i) => (q.moduleId === m.id ? i : -1)).filter((i) => i >= 0)
        return { m, total: idx.length, correct: idx.filter((i) => results[i]).length }
      })
      .filter((r) => r.total > 0)
    return (
      <div className="mx-auto max-w-3xl" aria-live="polite">
        <h1 className="text-3xl text-ink">{titleFor(mode)}: results</h1>
        <p className="tabular mt-4 font-serif text-5xl text-ink">
          {score}
          <span className="text-2xl text-ink-muted"> of {set.length} correct</span>
        </p>
        {answered < set.length && <p className="mt-1 text-sm text-ink-muted">{set.length - answered} not answered.</p>}
        <p className="mt-2 text-sm text-ink-muted">
          A formative check for your own learning, saved only in this browser. It is not a certification of AI competence or a
          validated measure of bias awareness.
        </p>
        <section aria-labelledby="mastery-title" className="mt-8 rounded-(--radius-card) border border-line bg-surface p-5 shadow-soft">
          <h2 id="mastery-title" className="text-xl text-ink">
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
                  <Link to={`/learn/${m.id}`} className="mt-1 inline-block text-sm font-medium text-assess underline">
                    Revisit {m.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
        <h2 className="mt-8 text-xl text-ink">Questions</h2>
        <ul className="mt-3 space-y-2">
          {set.map((q, i) => (
            <li key={q.id} className="flex gap-2 text-sm text-ink">
              {results[i] ? (
                <CheckCircle2 className="size-5 shrink-0 text-learn" aria-label="Correct" />
              ) : (
                <XCircle className="size-5 shrink-0 text-assess" aria-label={answers[i] == null ? 'Not answered' : 'Incorrect'} />
              )}
              <span>{q.stem}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setRound((r) => r + 1)
              setIndex(0)
              setDraft(null)
              setAnswers([])
              setFinished(false)
            }}
            className={`${btn} bg-brand text-on-accent`}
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

  return (
    <div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <Link to="/assess" className="text-ink-muted underline underline-offset-2 hover:text-ink">
          Assess
        </Link>
        <span className="text-ink-muted"> / </span>
        <span className="text-ink">{titleFor(mode)}</span>
      </nav>
      <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
        <span className="font-semibold uppercase tracking-wider text-assess">
          {remediationModule?.title} · {index + 1} of {set.length}
        </span>
        <DraftBadge status={q.reviewStatus} />
      </div>

      <nav aria-label="Question navigator" className="mt-3">
        <ol className="flex flex-wrap gap-1.5">
          {set.map((item, i) => {
            const a = answers[i]
            const state = a == null ? 'unanswered' : isCorrect(item, a) ? 'correct' : 'incorrect'
            const tone =
              state === 'correct'
                ? 'bg-learn text-on-accent border-learn'
                : state === 'incorrect'
                  ? 'bg-assess text-on-accent border-assess'
                  : 'bg-surface-raised text-ink border-line'
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === index ? 'step' : undefined}
                  aria-label={`Question ${i + 1}, ${state}`}
                  className={`tabular grid size-9 place-items-center rounded-full border text-sm font-semibold transition ${tone} ${i === index ? 'ring-2 ring-ink ring-offset-2 ring-offset-surface-muted' : ''}`}
                >
                  {i + 1}
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      <form key={q.id}
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="mt-6 animate-rise"
      >
        <fieldset disabled={submitted}>
          <legend className="font-serif text-2xl leading-snug text-ink">{q.stem}</legend>
          <div className="mt-4 space-y-2">
            {q.options.map((o, i) => {
              const letter = String.fromCharCode(65 + i)
              const state = !submitted
                ? selected === o.id
                  ? 'border-assess bg-assess-soft'
                  : 'border-line'
                : o.id === q.correctOptionId
                  ? 'border-learn bg-learn-soft'
                  : o.id === selected
                    ? 'border-assess bg-assess-soft'
                    : 'border-line opacity-80'
              return (
                <label key={o.id} className={`flex min-h-11 cursor-pointer gap-3 rounded-2xl border bg-surface-raised p-4 transition-colors duration-300 ${state}`}>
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
                    {submitted && (
                      <span className="mt-1 block text-sm text-ink-muted">
                        {o.id === q.correctOptionId ? 'Correct answer. ' : ''}
                        {o.rationale}
                      </span>
                    )}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        {!submitted ? (
          <button type="submit" disabled={!selected} className={`${btn} mt-5 bg-brand text-on-accent`}>
            Submit answer
          </button>
        ) : (
          <div className="mt-5 animate-fade space-y-4" aria-live="polite">
            <p className={`flex items-center gap-2 font-semibold ${correctNow ? 'text-learn' : 'text-assess'}`}>
              {correctNow ? <CheckCircle2 className="size-5" aria-hidden="true" /> : <XCircle className="size-5" aria-hidden="true" />}
              {correctNow ? 'Correct' : 'Not quite'}
            </p>
            <div className="rounded-(--radius-card) border-l-4 border-learn bg-learn-soft p-4 text-ink">
              <span className="font-semibold">Teaching pearl: </span>
              {q.teachingPearl}
            </div>
            {remediation && remediationModule && (
              <p className="text-sm">
                <Link to={`/learn/${remediationModule.id}/${remediation.id}`} className="font-medium text-assess underline">
                  Review: {remediation.title}
                </Link>
              </p>
            )}
            <ReferenceList ids={q.referenceIds} />
          </div>
        )}
      </form>

      <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-line pt-5">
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
            className={`${btn} bg-brand text-on-accent`}
          >
            {allAnswered ? 'See results' : 'Next question'} <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}
