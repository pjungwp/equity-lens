import { render, waitFor } from '@testing-library/react'
import { RouterProvider, createMemoryRouter } from 'react-router-dom'
import { AppProvider } from '../../src/app/AppProvider'
import { routes } from '../../src/app/routes'

export function setupBrowser() {
  localStorage.clear()
  window.scrollTo = () => {}
  Element.prototype.scrollIntoView = () => {}
  window.matchMedia = ((q: string) => ({
    matches: false,
    media: q,
    addEventListener() {},
    removeEventListener() {},
  })) as unknown as typeof window.matchMedia
}

/** Renders the app at `path` and waits until its lazily loaded page is on screen. */
export async function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>,
  )
  await waitFor(() => {
    if (!router.state.initialized || router.state.navigation.state !== 'idle') throw new Error('loading')
    if (!document.querySelector('main h1, main legend')) throw new Error('rendering')
  })
  return router
}
