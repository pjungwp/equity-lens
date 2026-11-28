import { describe, expect, it } from 'vitest'
import { modules, references, toolAreas } from '../../src/content'
import { AssessmentQuestionSchema } from '../../src/types/schemas'

describe('content', () => {
  it('has five modules and the six toolkit areas from the build plan', () => {
    expect(modules.map((m) => m.number)).toEqual([1, 2, 3, 4, 5])
    expect(toolAreas.map((a) => a.title)).toEqual(['Question', 'Reflect', 'Connect', 'Teach', 'Bias Lab', 'Governance'])
  })

  it('preserves the four-pillar terminology in Module 4', () => {
    expect(modules[3].topics).toEqual(['Question', 'Reflect', 'Connect', 'Teach'])
  })

  it('has unique reference ids that point at real modules', () => {
    const ids = references.map((r) => r.id)
    expect(new Set(ids).size).toBe(ids.length)
    const moduleIds = new Set(modules.map((m) => m.id))
    for (const r of references) for (const m of r.relatedModuleIds) expect(moduleIds).toContain(m)
  })
})

describe('assessment question schema', () => {
  const base = {
    id: 'm3-q1',
    moduleId: 'reconsider-fairness',
    learningObjectiveId: 'lo-3',
    cognitiveLevel: 'apply',
    stem: 'Stem',
    options: ['a', 'b', 'c', 'd'].map((id) => ({ id, text: id, rationale: 'why' })),
    correctOptionId: 'b',
    teachingPearl: 'Pearl',
    remediationScreenId: 'screen',
    referenceIds: [],
    reviewStatus: 'draft',
    version: '1',
  }

  it('accepts a valid question', () => {
    expect(AssessmentQuestionSchema.safeParse(base).success).toBe(true)
  })

  it('rejects a correct answer that is not an option, or the wrong option count', () => {
    expect(AssessmentQuestionSchema.safeParse({ ...base, correctOptionId: 'z' }).success).toBe(false)
    expect(AssessmentQuestionSchema.safeParse({ ...base, options: base.options.slice(0, 3) }).success).toBe(false)
  })
})
