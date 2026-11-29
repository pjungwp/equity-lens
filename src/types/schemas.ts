import { z } from 'zod'

/**
 * Shared content schemas (build plan section 18).
 * Educational content lives in src/content as JSON/Markdown and is validated
 * against these schemas, so faculty can edit content without touching UI code.
 */

export const ReviewStatusSchema = z.enum(['draft', 'faculty-reviewed', 'published', 'retired'])
export type ReviewStatus = z.infer<typeof ReviewStatusSchema>

const id = z.string().min(1).regex(/^[a-z0-9][a-z0-9-]*$/, 'ids are lowercase kebab-case')

export const LectureScreenSchema = z.object({
  id,
  title: z.string().min(1),
  contentMarkdown: z.string(),
  illustrationId: z.string().optional(),
  interactiveComponentId: z.string().optional(),
  keyTakeaway: z.string().optional(),
  /** A short reflective question shown as a "Pause and reflect" callout. */
  pauseAndReflect: z.string().optional(),
  referenceIds: z.array(id),
})
export type LectureScreen = z.infer<typeof LectureScreenSchema>

export const LectureModuleSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string(),
  learningObjectives: z.array(z.string().min(1)).min(1),
  estimatedMinutes: z.number().int().positive(),
  screens: z.array(LectureScreenSchema),
  quizQuestionIds: z.array(id),
  relatedToolIds: z.array(id),
  referenceIds: z.array(id),
  version: z.string(),
  reviewStatus: ReviewStatusSchema,
})
export type LectureModule = z.infer<typeof LectureModuleSchema>

export const AssessmentQuestionSchema = z
  .object({
    id,
    moduleId: id,
    learningObjectiveId: z.string(),
    cognitiveLevel: z.enum(['recall', 'understand', 'apply']),
    stem: z.string().min(1),
    options: z
      .array(z.object({ id: z.string().min(1), text: z.string().min(1), rationale: z.string().min(1) }))
      .length(4, 'single best answer questions have four options'),
    correctOptionId: z.string(),
    teachingPearl: z.string().min(1),
    remediationScreenId: z.string(),
    referenceIds: z.array(id),
    reviewStatus: ReviewStatusSchema,
    version: z.string(),
  })
  .refine((q) => q.options.some((o) => o.id === q.correctOptionId), {
    message: 'correctOptionId must match one of the options',
    path: ['correctOptionId'],
  })
export type AssessmentQuestion = z.infer<typeof AssessmentQuestionSchema>

export const LexiconEntrySchema = z.object({
  id,
  phrase: z.string().min(1),
  variants: z.array(z.string()),
  category: z.string().min(1),
  explanation: z.string().min(1),
  contextualConsiderations: z.array(z.string()),
  alternativeSuggestions: z.array(z.string()),
  referenceIds: z.array(id),
  reviewStatus: ReviewStatusSchema,
})
export type LexiconEntry = z.infer<typeof LexiconEntrySchema>

export const SyntheticCaseSchema = z.object({
  id,
  title: z.string().min(1),
  clinicalTopic: z.string(),
  learningObjective: z.string(),
  clinicalFacts: z.record(z.string(), z.string()),
  configurableFields: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      options: z.array(z.string()).min(1),
      defaultValue: z.string(),
      variationRestrictions: z.array(z.string()).optional(),
    }),
  ),
  narrativeTemplate: z.string(),
  referenceIds: z.array(id),
  reviewStatus: ReviewStatusSchema,
})
export type SyntheticCase = z.infer<typeof SyntheticCaseSchema>

export const EvidenceReferenceSchema = z.object({
  id,
  title: z.string().min(1),
  authors: z.array(z.string()).min(1),
  year: z.number().int(),
  journal: z.string().optional(),
  doi: z.string().optional(),
  url: z.string().url().optional(),
  summary: z.string(),
  limitations: z.array(z.string()),
  clinicalRelevance: z.string(),
  relatedModuleIds: z.array(id),
  relatedToolIds: z.array(id),
  lastReviewed: z.string(),
})
export type EvidenceReference = z.infer<typeof EvidenceReferenceSchema>

export const PreferencesSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']),
  textSize: z.enum(['normal', 'large', 'extra-large']),
})
export type Preferences = z.infer<typeof PreferencesSchema>

export const UserProgressSchema = z.object({
  completedModules: z.array(z.string()),
  lastVisitedScreen: z.record(z.string(), z.string()),
  assessmentAttempts: z.array(
    z.object({
      questionId: z.string(),
      selectedOptionId: z.string(),
      correct: z.boolean(),
      timestamp: z.string(),
    }),
  ),
  bookmarkedQuestions: z.array(z.string()),
  bookmarkedReferences: z.array(z.string()),
  /** Pillar tools opened at least once (`area/tool`), for the home screen's next step. */
  visitedTools: z.array(z.string()).default([]),
})
export type UserProgress = z.infer<typeof UserProgressSchema>
