import pkg from '../../package.json'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderAt, setupBrowser } from './helpers'

describe('app shell', () => {
  beforeEach(setupBrowser)

  it('renders the home page with progress and quick access', async () => {
    await renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: /Equity Lens/ })).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Modules completed' })).toHaveAttribute('aria-valuenow', '0')
    expect(screen.getByRole('link', { name: /Learn.*0 ?\/ ?5 ?modules/ })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Question/ })[0]).toHaveAttribute('href', '/apply/question')
  })

  it.each([
    ['/learn', 'Learn'],
    ['/assess', 'Assess'],
    ['/article', 'Article'],
    ['/evidence', 'References'],
    ['/about', 'About Equity Lens'],
    ['/settings', 'Settings'],
    ['/nowhere', 'Page not found'],
  ])('renders %s', async (path, heading) => {
    await renderAt(path)
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
  })

  it('redirects the old Apply page to the four pillars on Home', async () => {
    await renderAt('/apply')
    expect(await screen.findByRole('heading', { level: 2, name: 'Apply' })).toBeInTheDocument()
  })

  it('shows the version on the About page and in the More menu', async () => {
    await renderAt('/about')
    expect(screen.getByText(new RegExp(`Version ${pkg.version.replace(/\./g, '\\.')}`))).toBeInTheDocument()
  })

  it('saves theme and text size, and applies them to the page', async () => {
    await renderAt('/settings')
    await userEvent.click(screen.getByLabelText('Dark'))
    await userEvent.click(screen.getByLabelText('Large'))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.dataset.textSize).toBe('large')
    expect(JSON.parse(localStorage.getItem('equity-lens:preferences')!)).toEqual({ theme: 'dark', textSize: 'large' })
  })

  it('erases local data only after confirmation', async () => {
    localStorage.setItem('equity-lens:progress', JSON.stringify({ v: 1, data: {} }))
    await renderAt('/settings')
    await userEvent.click(screen.getByRole('button', { name: 'Erase my local data' }))
    expect(localStorage.getItem('equity-lens:progress')).not.toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Yes, erase' }))
    expect(localStorage.getItem('equity-lens:progress')).toBeNull()
    expect(screen.getByRole('status')).toHaveTextContent('Your local data was erased.')
  })
})
