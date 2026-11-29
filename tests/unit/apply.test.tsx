import { cleanup, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderAt, setupBrowser } from './helpers'
import { toolRegistry } from '../../src/modules/apply/registry'

describe('apply toolkit', () => {
  beforeEach(setupBrowser)

  it('renders every registered tool without crashing', async () => {
    for (const [area, tools] of Object.entries(toolRegistry)) {
      for (const t of tools ?? []) {
        await renderAt(`/apply/${area}/${t.id}`)
        expect(screen.getByRole('heading', { level: 1, name: t.title })).toBeInTheDocument()
        cleanup()
      }
    }
  })

  it('language auditor highlights the example and does not store text', async () => {
    await renderAt('/apply/question/language-auditor')
    await userEvent.click(screen.getByRole('button', { name: 'Load example' }))
    expect(screen.getByText('Potential review points: 4')).toBeInTheDocument()
    // Only the fact that the tool was opened is saved; never the text.
    const stored = localStorage.getItem('equity-lens:progress') ?? ''
    expect(JSON.parse(stored).data.visitedTools).toEqual(['question/language-auditor'])
    expect(Object.keys(localStorage).every((k) => !(localStorage.getItem(k) ?? '').toLowerCase().includes('hardworking'))).toBe(true)
  })

  it('narrative auditor shows review points for the sample collection', async () => {
    await renderAt('/apply/teach/narrative-auditor')
    await userEvent.click(screen.getByRole('button', { name: /Load the illustrative/ }))
    expect(screen.getByText(/All 3 cases with “Missed appointments” are in Group A/)).toBeInTheDocument()
  })

  it('fact versus assumption gives feedback', async () => {
    await renderAt('/apply/reflect/fact-assumption')
    const first = screen.getByText(/missed two of her last four/).closest('li')!
    await userEvent.click(within(first).getByRole('button', { name: 'Fact' }))
    expect(within(first).getByText(/Suggested: Fact/)).toBeInTheDocument()
  })
})
