import type { AssessmentQuestion, UserProgress } from '../types/schemas'

export type Rng = () => number
type Attempt = UserProgress['assessmentAttempts'][number]

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Latest attempt per question. */
export function latestAttempts(attempts: Attempt[]): Map<string, Attempt> {
  const m = new Map<string, Attempt>()
  for (const a of attempts) {
    const prev = m.get(a.questionId)
    if (!prev || prev.timestamp <= a.timestamp) m.set(a.questionId, a)
  }
  return m
}

/**
 * Pick `count` questions, preferring ones never attempted, then ones last answered
 * incorrectly, then the rest, so retakes show alternative questions.
 */
export function selectQuestions(pool: AssessmentQuestion[], count: number, attempts: Attempt[], rng: Rng = Math.random) {
  const latest = latestAttempts(attempts)
  const rank = (q: AssessmentQuestion) => {
    const a = latest.get(q.id)
    return !a ? 0 : a.correct ? 2 : 1
  }
  const shuffled = shuffle(pool, rng)
  return shuffled.sort((x, y) => rank(x) - rank(y)).slice(0, Math.min(count, pool.length))
}

/** Balanced comprehensive assessment: the same number from each module (remainder spread). */
export function selectComprehensive(
  pool: AssessmentQuestion[],
  moduleIds: string[],
  count: number,
  attempts: Attempt[],
  rng: Rng = Math.random,
) {
  const per = Math.floor(count / moduleIds.length)
  let extra = count - per * moduleIds.length
  const chosen: AssessmentQuestion[] = []
  for (const m of moduleIds) {
    const n = per + (extra-- > 0 ? 1 : 0)
    chosen.push(...selectQuestions(pool.filter((q) => q.moduleId === m), n, attempts, rng))
  }
  return shuffle(chosen, rng)
}

export function withShuffledOptions(q: AssessmentQuestion, rng: Rng = Math.random): AssessmentQuestion {
  return { ...q, options: shuffle(q.options, rng) }
}

export const isCorrect = (q: AssessmentQuestion, optionId: string) => q.correctOptionId === optionId

export type ModuleSummary = { moduleId: string; attempted: number; correct: number; total: number }

/** Per-module summary from each question's latest attempt. */
export function summarize(pool: AssessmentQuestion[], moduleIds: string[], attempts: Attempt[]): ModuleSummary[] {
  const latest = latestAttempts(attempts)
  return moduleIds.map((moduleId) => {
    const qs = pool.filter((q) => q.moduleId === moduleId)
    const tried = qs.map((q) => latest.get(q.id)).filter((a) => a !== undefined)
    return { moduleId, attempted: tried.length, correct: tried.filter((a) => a.correct).length, total: qs.length }
  })
}

export function incorrectQuestionIds(attempts: Attempt[]): string[] {
  return [...latestAttempts(attempts).values()].filter((a) => !a.correct).map((a) => a.questionId)
}
