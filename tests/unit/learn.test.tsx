import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { lectures } from '../../src/content'
import { renderAt, setupBrowser } from './helpers'
import { demos } from '../../src/modules/learn/demos'

describe('lecture content', () => {
  it('has five modules of 5–7 screens with unique screen ids', async () => {
    expect(lectures).toHaveLength(5)
    for (const l of lectures) {
      expect(l.screens.length).toBeGreaterThanOrEqual(5)
      expect(l.screens.length).toBeLessThanOrEqual(7)
      expect(new Set(l.screens.map((s) => s.id)).size).toBe(l.screens.length)
    }
  })
  it('only references known demos and references', async () => {
    const { getReference } = await import('../../src/content')
    for (const l of lectures)
      for (const s of l.screens) {
        if (s.interactiveComponentId) expect(demos).toHaveProperty(s.interactiveComponentId)
        for (const r of [...s.referenceIds]) expect(getReference(r), r).toBeDefined()
      }
  })
})

describe('lecture player', () => {
  beforeEach(setupBrowser)

  it('navigates forward and back and remembers the last screen', async () => {
    const router = await renderAt('/learn/understand-ai-bias')
    expect(await screen.findByRole('heading', { level: 1, name: 'Why AI bias matters in healthcare' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Next/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'Data-driven bias' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/learn/understand-ai-bias/data-driven-bias')
    const saved = JSON.parse(localStorage.getItem('equity-lens:progress')!)
    expect(saved.data.lastVisitedScreen['understand-ai-bias']).toBe('data-driven-bias')
    await userEvent.click(screen.getByRole('button', { name: /Previous/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'Why AI bias matters in healthcare' })).toBeInTheDocument()
  })

  it('marks a module complete on the last screen', async () => {
    await renderAt('/learn/take-action/summary')
    await userEvent.click(await screen.findByRole('button', { name: /Mark complete/ }))
    expect(screen.getByRole('heading', { name: 'Module 5 complete' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Take the knowledge check/ })).toHaveAttribute('href', '/assess/quiz/take-action')
    const saved = JSON.parse(localStorage.getItem('equity-lens:progress')!)
    expect(saved.data.completedModules).toContain('take-action')
  })

  it('offers resume on the module list', async () => {
    localStorage.setItem(
      'equity-lens:progress',
      JSON.stringify({ v: 1, data: { completedModules: [], lastVisitedScreen: { 'recognize-harm': 'pulse-oximetry' }, assessmentAttempts: [], bookmarkedQuestions: [], bookmarkedReferences: [] } }),
    )
    await renderAt('/learn')
    expect(await screen.findByLabelText('In progress, screen 2')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Recognize Harm/ })).toHaveAttribute('href', '/learn/recognize-harm/pulse-oximetry')
  })
})
