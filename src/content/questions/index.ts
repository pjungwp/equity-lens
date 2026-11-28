import { z } from 'zod'
import { AssessmentQuestionSchema, type AssessmentQuestion } from '../../types/schemas'
import { module1Questions } from './module1'
import { module2Questions } from './module2'
import { module3Questions } from './module3'
import { module4Questions } from './module4'
import { module5Questions } from './module5'

/** The 50-question formative bank, validated at load. All items are drafts for faculty review. */
export const questions: AssessmentQuestion[] = z
  .array(AssessmentQuestionSchema)
  .parse([...module1Questions, ...module2Questions, ...module3Questions, ...module4Questions, ...module5Questions])

const byId = new Map(questions.map((q) => [q.id, q]))
export const getQuestion = (id: string) => byId.get(id)
export const questionsForModule = (moduleId: string) => questions.filter((q) => q.moduleId === moduleId)
