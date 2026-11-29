import type { UserProgress } from '../types/schemas'

export type JourneyLecture = { id: string; firstScreenId: string }
export type JourneyStage = 'start' | 'continue' | 'assess' | 'apply' | 'review'
export type Journey = {
  stage: JourneyStage
  /** Primary home action. */
  label: string
  detail: string
  to: string
  learnDone: boolean
  assessDone: boolean
  applyDone: boolean
  /** 1, 2 or 3: the step the learner is on (3 once everything is done). */
  currentStep: 1 | 2 | 3
}

/**
 * Picks the one recommended next action from locally saved progress:
 * Begin Learning → Continue Learning → Test Your Knowledge → Explore Practical Tools → Review & Explore.
 * "Assessment done" means every question in the bank has been answered at least once.
 */
export function nextStep(
  progress: UserProgress,
  lectures: JourneyLecture[],
  questionIds: string[],
  shortTitle: (id: string) => string,
): Journey {
  const done = new Set(progress.completedModules)
  const learnDone = lectures.every((l) => done.has(l.id))
  const answered = new Set(progress.assessmentAttempts.map((a) => a.questionId))
  const assessDone = questionIds.length > 0 && questionIds.every((id) => answered.has(id))
  const applyDone = (progress.visitedTools ?? []).length > 0
  // Opening the first screen of a module is not progress yet: keep "Begin" until the learner moves past it.
  const started =
    done.size > 0 ||
    Object.entries(progress.lastVisitedScreen).some(([id, screen]) => {
      const lec = lectures.find((l) => l.id === id)
      return !!lec?.firstScreenId && screen !== lec.firstScreenId
    })
  const base = { learnDone, assessDone, applyDone }

  if (!learnDone) {
    const i = lectures.findIndex((l) => !done.has(l.id))
    const lec = lectures[i]
    const screen = progress.lastVisitedScreen[lec.id] ?? lec.firstScreenId
    const lecTo = screen ? `/learn/${lec.id}/${screen}` : `/learn/${lec.id}`
    if (!started)
      return { ...base, stage: 'start', label: 'Begin Learning', detail: '5 mini-lessons, interactive examples and knowledge checks', to: lec.firstScreenId ? `/learn/${lec.id}/${lec.firstScreenId}` : `/learn/${lec.id}`, currentStep: 1 }
    return { ...base, stage: 'continue', label: 'Continue Learning', detail: `Module ${i + 1} of ${lectures.length}: ${shortTitle(lec.id)}`, to: lecTo, currentStep: 1 }
  }
  if (!assessDone)
    return { ...base, stage: 'assess', label: 'Test Your Knowledge', detail: 'Knowledge Check: 10 questions across all modules', to: '/assess/quiz/comprehensive', currentStep: 2 }
  if (!applyDone)
    return { ...base, stage: 'apply', label: 'Explore Practical Tools', detail: 'Question, Reflect, Connect and Teach', to: '/#apply', currentStep: 3 }
  return { ...base, stage: 'review', label: 'Review & Explore', detail: 'Revisit any module or tool', to: '/learn', currentStep: 3 }
}
