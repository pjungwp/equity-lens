import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { lectures, questions } from '../../src/content'
import {
  incorrectQuestionIds,
  selectComprehensive,
  selectQuestions,
  seededShuffleCheck,
  summarize,
} from './assessHelpers'
import { renderAt, setupBrowser } from './helpers'

describe('question bank', () => {
  it('has 50 questions, 10 per module, with unique ids', async () => {
    expect(questions).toHaveLength(50)
    expect(new Set(questions.map((q) => q.id)).size).toBe(50)
    for (const l of lectures) expect(questions.filter((q) => q.moduleId === l.id)).toHaveLength(10)
  })
  it('follows the 20/30/50 cognitive blueprint', async () => {
    const count = (lvl: string) => questions.filter((q) => q.cognitiveLevel === lvl).length
    expect([count('recall'), count('understand'), count('apply')]).toEqual([10, 15, 25])
  })
  it('links every question to a real remediation screen', async () => {
    for (const q of questions) {
      const lec = lectures.find((l) => l.id === q.moduleId)!
      expect(lec.screens.map((s) => s.id), q.id).toContain(q.remediationScreenId)
    }
  })
})

describe('assessment engine', () => {
  const pool = questions.filter((q) => q.moduleId === 'understand-ai-bias')
  const ts = (n: number) => new Date(2026, 0, 1, 0, n).toISOString()

  it('prefers unseen, then incorrect, questions on retakes', async () => {
    const attempts = pool.slice(0, 8).map((q, i) => ({ questionId: q.id, selectedOptionId: 'a', correct: i !== 0, timestamp: ts(i) }))
    const picked = selectQuestions(pool, 3, attempts, () => 0.3).map((q) => q.id)
    expect(picked).toEqual(expect.arrayContaining([pool[8].id, pool[9].id, pool[0].id]))
  })

  it('balances the comprehensive assessment across modules', async () => {
    const picked = selectComprehensive(questions, lectures.map((l) => l.id), 10, [], () => 0.5)
    expect(picked).toHaveLength(10)
    for (const l of lectures) expect(picked.filter((q) => q.moduleId === l.id)).toHaveLength(2)
  })

  it('uses the latest attempt for review and summary', async () => {
    const id = pool[0].id
    const attempts = [
      { questionId: id, selectedOptionId: 'x', correct: false, timestamp: ts(1) },
      { questionId: id, selectedOptionId: 'y', correct: true, timestamp: ts(2) },
      { questionId: pool[1].id, selectedOptionId: 'x', correct: false, timestamp: ts(3) },
    ]
    expect(incorrectQuestionIds(attempts)).toEqual([pool[1].id])
    expect(summarize(questions, ['understand-ai-bias'], attempts)[0]).toEqual({ moduleId: 'understand-ai-bias', attempted: 2, correct: 1, total: 10 })
  })

  it('shuffles without losing options', async () => {
    expect(seededShuffleCheck()).toBe(true)
  })
})

describe('quiz player', () => {
  beforeEach(setupBrowser)

  it('runs a module check with feedback for every option and records attempts', async () => {
    await renderAt('/assess/quiz/reconsider-fairness')
    for (let i = 0; i < 3; i++) {
      const radios = await screen.findAllByRole('radio')
      expect(radios).toHaveLength(4)
      await userEvent.click(radios[0])
      await userEvent.click(screen.getByRole('button', { name: 'Submit answer' }))
      expect(screen.getByText(/Teaching pearl/)).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: 'Explanation' })).toBeInTheDocument()
      expect(screen.getByText('Why not the others')).toBeInTheDocument()
      await userEvent.click(screen.getByRole('button', { name: /Next question|See results/ }))
    }
    expect(screen.getByText(/of 3 correct/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Mastery by learning objective' })).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: /Module 3 objective/ })).toBeInTheDocument()
    const saved = JSON.parse(localStorage.getItem('equity-lens:progress')!)
    expect(saved.data.assessmentAttempts).toHaveLength(3)
  })

  it('lets learners jump between questions with the navigator', async () => {
    await renderAt('/assess/quiz/recognize-harm')
    const nav = await screen.findByRole('navigation', { name: 'Question navigator' })
    const buttons = within(nav).getAllByRole('button')
    expect(buttons).toHaveLength(3)
    expect(buttons[0]).toHaveAttribute('aria-current', 'step')
    await userEvent.click(buttons[2])
    expect(within(nav).getByRole('button', { name: /Question 3/ })).toHaveAttribute('aria-current', 'step')
    await userEvent.click(screen.getAllByRole('radio')[0])
    await userEvent.click(screen.getByRole('button', { name: 'Submit answer' }))
    expect(within(nav).getByRole('button', { name: /Question 3, (correct|incorrect)/ })).toBeInTheDocument()
  })

  it('bookmarks a question', async () => {
    await renderAt('/assess/quiz/take-action')
    await userEvent.click(await screen.findByRole('button', { name: 'Bookmark' }))
    expect(screen.getByRole('button', { name: 'Bookmarked' })).toHaveAttribute('aria-pressed', 'true')
    const saved = JSON.parse(localStorage.getItem('equity-lens:progress')!)
    expect(saved.data.bookmarkedQuestions).toHaveLength(1)
  })

  it('shows an empty review state', async () => {
    await renderAt('/assess/quiz/review')
    expect(await screen.findByText('You have no incorrect answers to review.')).toBeInTheDocument()
  })
})
