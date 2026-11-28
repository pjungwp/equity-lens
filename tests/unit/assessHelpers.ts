import { questions } from '../../src/content'
import { seededRandom } from '../../src/engines/simulationEngine'
import { withShuffledOptions } from '../../src/engines/assessmentEngine'
export { incorrectQuestionIds, selectComprehensive, selectQuestions, summarize } from '../../src/engines/assessmentEngine'

export function seededShuffleCheck() {
  const q = questions[0]
  const s = withShuffledOptions(q, seededRandom(7))
  return s.options.length === 4 && new Set(s.options.map((o) => o.id)).size === 4 && s.correctOptionId === q.correctOptionId
}
