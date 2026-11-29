import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderAt, setupBrowser } from './helpers'

describe('AI prompt buttons', () => {
  beforeEach(setupBrowser)
  it('creates a copy-ready prompt field on demand and calls no network', async () => {
    await renderAt('/apply/reflect/reflection')
    expect(screen.queryByRole('textbox', { name: /^Prompt/ })).toBeNull()
    await userEvent.click(screen.getAllByRole('button', { name: 'Copy prompt' })[0])
    const box = screen.getByRole('textbox', { name: /^Prompt/ }) as HTMLTextAreaElement
    expect(box.readOnly).toBe(true)
    expect(box.value.length).toBeGreaterThan(50)
  })
})
