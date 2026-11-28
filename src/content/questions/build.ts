import type { AssessmentQuestion } from '../../types/schemas'

type Opt = [text: string, rationale: string]

/** Compact authoring helper. Option ids are a–d in the order written. */
export function q(
  id: string,
  moduleId: string,
  cognitiveLevel: AssessmentQuestion['cognitiveLevel'],
  stem: string,
  options: [Opt, Opt, Opt, Opt],
  correct: 'a' | 'b' | 'c' | 'd',
  teachingPearl: string,
  remediationScreenId: string,
  referenceIds: string[] = [],
): AssessmentQuestion {
  const ids = ['a', 'b', 'c', 'd']
  return {
    id,
    moduleId,
    learningObjectiveId: `${moduleId}-lo`,
    cognitiveLevel,
    stem,
    options: options.map(([text, rationale], i) => ({ id: ids[i], text, rationale })),
    correctOptionId: correct,
    teachingPearl,
    remediationScreenId,
    referenceIds,
    reviewStatus: 'draft',
    version: '0.1.0',
  }
}
