import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderAt, setupBrowser } from './helpers'
import { toolRegistry } from '../../src/modules/apply/registry'

describe('apply toolkit', () => {
  beforeEach(setupBrowser)

  it('renders every registered tool without crashing', () => {
    for (const [area, tools] of Object.entries(toolRegistry)) {
      for (const t of tools ?? []) {
        const { unmount } = (() => {
          renderAt(`/apply/${area}/${t.id}`)
          return { unmount: () => document.body.replaceChildren() }
        })()
        expect(screen.getByRole('heading', { level: 1, name: t.title })).toBeInTheDocument()
        unmount()
      }
    }
  })

  it('language auditor highlights the example and does not store text', async () => {
    renderAt('/apply/question/language-auditor')
    await userEvent.click(screen.getByRole('button', { name: 'Load example' }))
    expect(screen.getByText('Potential review points: 4')).toBeInTheDocument()
    expect(localStorage.getItem('equity-lens:progress')).toBeNull()
  })

  it('narrative auditor shows review points for the sample collection', async () => {
    renderAt('/apply/teach/narrative-auditor')
    await userEvent.click(screen.getByRole('button', { name: /Load the illustrative/ }))
    expect(screen.getByText(/All 3 cases with “Missed appointments” are in Group A/)).toBeInTheDocument()
  })

  it('fact versus assumption gives feedback', async () => {
    renderAt('/apply/reflect/fact-assumption')
    const first = screen.getByText(/missed two of her last four/).closest('li')!
    await userEvent.click(within(first).getByRole('button', { name: 'Fact' }))
    expect(within(first).getByText(/Suggested: Fact/)).toBeInTheDocument()
  })
})
