import { describe, expect, it } from 'vitest'
import { emptyProgress } from '../../src/app/AppProvider'
import { nextStep } from '../../src/engines/journey'
import type { UserProgress } from '../../src/types/schemas'

const lecs = [
  { id: 'a', firstScreenId: 'a1' },
  { id: 'b', firstScreenId: 'b1' },
]
const qs = ['q1', 'q2']
const t = (id: string) => id.toUpperCase()
const at = (questionId: string) => ({ questionId, selectedOptionId: 'x', correct: true, timestamp: '2026-01-01' })
const p = (over: Partial<UserProgress>): UserProgress => ({ ...emptyProgress, ...over })

describe('nextStep', () => {
  it('starts with Begin Learning on a first visit', () => {
    const j = nextStep(p({}), lecs, qs, t)
    expect([j.stage, j.label, j.to, j.currentStep]).toEqual(['start', 'Begin Learning', '/learn/a/a1', 1])
  })
  it('keeps Begin Learning when only the first screen was opened', () => {
    expect(nextStep(p({ lastVisitedScreen: { a: 'a1' } }), lecs, qs, t).label).toBe('Begin Learning')
  })
  it('continues the first unfinished module at the last screen seen', () => {
    const j = nextStep(p({ completedModules: ['a'], lastVisitedScreen: { b: 'b3' } }), lecs, qs, t)
    expect([j.label, j.to, j.detail]).toEqual(['Continue Learning', '/learn/b/b3', 'Module 2 of 2: B'])
  })
  it('moves to the knowledge check, then tools, then review', () => {
    const learned = { completedModules: ['a', 'b'] }
    expect(nextStep(p(learned), lecs, qs, t).label).toBe('Test Your Knowledge')
    const assessed = { ...learned, assessmentAttempts: [at('q1'), at('q2')] }
    expect(nextStep(p(assessed), lecs, qs, t)).toMatchObject({ label: 'Explore Practical Tools', to: '/#apply', currentStep: 3 })
    expect(nextStep(p({ ...assessed, visitedTools: ['question/x'] }), lecs, qs, t)).toMatchObject({ stage: 'review', label: 'Review & Explore' })
  })
})
