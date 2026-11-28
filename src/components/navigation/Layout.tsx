import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { Logo } from './Logo'
import { UpdateBanner, VersionBadge } from './UpdateBanner'
import { HeaderActions } from '../share/HeaderActions'
import { primaryNav, secondaryNav, type NavItem } from './navItems'

const sideLink = ({ isActive }: { isActive: boolean }) =>
  [
    'flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium transition-colors',
    isActive
      ? 'bg-brand text-on-accent shadow-soft'
      : 'text-ink-muted hover:bg-surface hover:text-ink',
  ].join(' ')

function SideItem({ item }: { item: NavItem }) {
  const Icon = item.icon
  return (
    <NavLink to={item.to} end={item.to === '/'} className={sideLink}>
      <Icon className="size-5" aria-hidden="true" />
      {item.label}
    </NavLink>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  // Move focus to the page on navigation so keyboard and screen-reader users land on new content.
  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true })
    // Pages with a #section handle their own scrolling.
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="min-h-dvh md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {/* Desktop and tablet sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-surface-muted md:flex md:sticky md:top-0 md:h-dvh">
        <header className="px-5 pb-6 pt-6">
          <NavLink to="/" aria-label="Equity Lens home">
            <Logo />
          </NavLink>
          <VersionBadge className="mt-3" />
          <div className="mt-4 flex flex-wrap gap-2">
            <HeaderActions />
          </div>
        </header>
        <nav aria-label="Main" className="flex flex-1 flex-col gap-1 px-3">
          {primaryNav.map((item) => (
            <SideItem key={item.to} item={item} />
          ))}
          <div className="my-3 border-t border-line" />
          {secondaryNav.map((item) => (
            <SideItem key={item.to} item={item} />
          ))}
        </nav>
        <p className="px-5 py-5 font-serif text-sm italic text-ink-muted">Free · Educational · Evidence-informed</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-line bg-surface-muted/95 px-4 py-3 backdrop-blur md:hidden">
          <span className="flex min-w-0 items-center gap-2">
            <NavLink to="/" aria-label="Equity Lens home">
              <Logo compact />
            </NavLink>
            <VersionBadge />
          </span>
          <div className="flex gap-0.5">
          <HeaderActions compact />
          <nav aria-label="Secondary" className="flex gap-0.5">
            {secondaryNav.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  aria-label={item.label}
                  className={({ isActive }) =>
                    `grid size-10 place-items-center rounded-lg ${isActive ? 'bg-brand-soft text-ink' : 'text-ink-muted hover:bg-surface'}`
                  }
                >
                  <Icon className="size-5" aria-hidden="true" />
                </NavLink>
              )
            })}
          </nav>
          </div>
        </header>

        <UpdateBanner />
        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-6 outline-none sm:px-6 md:pb-12 md:pt-10 lg:px-10"
        >
          <Outlet />
        </main>

        {/* Mobile bottom navigation */}
        <nav
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          {primaryNav.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium ${isActive ? 'text-learn' : 'text-ink-muted'}`
                }
              >
                <Icon className="size-6" aria-hidden="true" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
