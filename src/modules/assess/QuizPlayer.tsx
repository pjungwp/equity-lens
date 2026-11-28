import { ArrowRight, Bookmark, BookmarkCheck, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import { DraftBadge } from '../../components/shared/Notice'
import { ReferenceList } from '../../components/shared/ReferenceList'
import { getLecture, getQuestion, lectures, questions } from '../../content'
import {
  incorrectQuestionIds,
  isCorrect,
  selectComprehensive,
  selectQuestions,
  withShuffledOptions,
} from '../../engines/assessmentEngine'
import type { AssessmentQuestion } from '../../types/schemas'

const btn = 'inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:opacity-40'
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
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState<boolean[]>([])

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

  const done = index >= set.length
  if (done) {
    const score = results.filter(Boolean).length
    return (
      <div className="mx-auto max-w-3xl" aria-live="polite">
        <h1 className="text-2xl font-semibold text-ink">{titleFor(mode)}: results</h1>
        <p className="mt-3 text-3xl font-semibold text-ink">
          {score} of {set.length} correct
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          A formative check for your own learning, saved only in this browser. It is not a certification of AI competence or a
          validated measure of bias awareness.
        </p>
        <ul className="mt-5 space-y-2">
          {set.map((q, i) => (
            <li key={q.id} className="flex gap-2 text-sm text-ink">
              {results[i] ? (
                <CheckCircle2 className="size-5 shrink-0 text-learn" aria-label="Correct" />
              ) : (
                <XCircle className="size-5 shrink-0 text-apply" aria-label="Incorrect" />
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
              setSelected(null)
              setSubmitted(false)
              setResults([])
            }}
            className={`${btn} bg-assess text-white dark:text-[#0f1a22]`}
          >
            <RotateCcw className="size-4" aria-hidden="true" /> Retake with different questions
          </button>
          <Link to="/assess" className={`${btn} border border-line text-ink hover:bg-surface-muted`}>
            Back to Assess
          </Link>
        </div>
      </div>
    )
  }

  const q = set[index]
  const bookmarked = progress.bookmarkedQuestions.includes(q.id)
  const correctNow = submitted && selected !== null && isCorrect(q, selected)
  const remediationModule = getLecture(q.moduleId)
  const remediation = remediationModule?.screens.find((s) => s.id === q.remediationScreenId)

  const submit = () => {
    if (!selected) return
    const correct = isCorrect(q, selected)
    setSubmitted(true)
    setResults((r) => [...r, correct])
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
        <Link to="/assess" className="text-ink-muted hover:text-ink">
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

      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="mt-4"
      >
        <fieldset disabled={submitted}>
          <legend className="text-lg font-semibold text-ink">{q.stem}</legend>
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
                    ? 'border-apply bg-apply-soft'
                    : 'border-line opacity-80'
              return (
                <label key={o.id} className={`flex min-h-11 cursor-pointer gap-3 rounded-xl border p-3 ${state}`}>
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
          <button type="submit" disabled={!selected} className={`${btn} mt-5 bg-assess text-white dark:text-[#0f1a22]`}>
            Submit answer
          </button>
        ) : (
          <div className="mt-5 space-y-4" aria-live="polite">
            <p className={`flex items-center gap-2 font-semibold ${correctNow ? 'text-learn' : 'text-apply'}`}>
              {correctNow ? <CheckCircle2 className="size-5" aria-hidden="true" /> : <XCircle className="size-5" aria-hidden="true" />}
              {correctNow ? 'Correct' : 'Not quite'}
            </p>
            <div className="rounded-2xl bg-assess-soft p-4 text-ink">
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
          className={`${btn} border border-line text-ink hover:bg-surface-muted`}
        >
          {bookmarked ? <BookmarkCheck className="size-4" aria-hidden="true" /> : <Bookmark className="size-4" aria-hidden="true" />}
          {bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>
        {submitted && (
          <button
            type="button"
            onClick={() => {
              setIndex((i) => i + 1)
              setSelected(null)
              setSubmitted(false)
            }}
            className={`${btn} bg-assess text-white dark:text-[#0f1a22]`}
          >
            {index + 1 < set.length ? 'Next question' : 'See results'} <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}
