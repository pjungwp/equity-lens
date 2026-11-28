import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { AppProvider } from '../../src/app/AppProvider'
import { routes } from '../../src/app/routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )
}

describe('app shell', () => {
  beforeEach(() => {
    localStorage.clear()
    window.scrollTo = () => {}
    window.matchMedia = ((q: string) => ({
      matches: false,
      media: q,
      addEventListener() {},
      removeEventListener() {},
    })) as unknown as typeof window.matchMedia
  })

  it('renders the home page with progress and quick access', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: 'See beyond the assumption.' })).toBeInTheDocument()
    expect(screen.getByText('0 of 5 modules')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Question/ })[0]).toHaveAttribute('href', '/apply#question')
  })

  it.each([
    ['/learn', 'Learn'],
    ['/assess', 'Assess'],
    ['/apply', 'Apply'],
    ['/evidence', 'References'],
    ['/about', 'About Equity Lens'],
    ['/settings', 'Display and data'],
    ['/nowhere', 'Page not found'],
  ])('renders %s', (path, heading) => {
    renderAt(path)
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
  })

  it('saves theme and text size, and applies them to the page', async () => {
    renderAt('/settings')
    await userEvent.click(screen.getByLabelText('Dark'))
    await userEvent.click(screen.getByLabelText('Large'))
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.dataset.textSize).toBe('large')
    expect(JSON.parse(localStorage.getItem('equity-lens:preferences')!)).toEqual({ theme: 'dark', textSize: 'large' })
  })

  it('erases local data only after confirmation', async () => {
    localStorage.setItem('equity-lens:progress', JSON.stringify({ v: 1, data: {} }))
    renderAt('/settings')
    await userEvent.click(screen.getByRole('button', { name: 'Erase my local data' }))
    expect(localStorage.getItem('equity-lens:progress')).not.toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Yes, erase' }))
    expect(localStorage.getItem('equity-lens:progress')).toBeNull()
    expect(screen.getByRole('status')).toHaveTextContent('Your local data was erased.')
  })
})
