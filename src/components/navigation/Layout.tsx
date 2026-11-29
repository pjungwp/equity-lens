import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { HeaderControls } from './HeaderControls'
import { LogoMark } from './Logo'
import { primaryNav } from './navItems'
import { UpdateBanner } from './UpdateBanner'

function Tabs({ className }: { className: string }) {
  return (
    <nav aria-label="Main" className={className}>
      {primaryNav.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors active:scale-[0.98] ${
                isActive ? 'bg-highlight text-forest shadow-soft' : 'text-header-muted hover:bg-white/10 hover:text-header-ink'
              }`
            }
          >
            <Icon className="size-4" aria-hidden="true" />
            {item.label}
          </NavLink>
        )
      })}
    </nav>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  // Move focus to the page on navigation so keyboard and screen-reader users land on new content.
  useEffect(() => {
    mainRef.current?.focus({ preventScroll: true })
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {/* Universal MedEdLab header */}
      <header className="sticky top-0 z-30 bg-header pt-[env(safe-area-inset-top)] text-header-ink">
        <div className="mx-auto flex min-h-14 w-full max-w-[1280px] min-[600px]:min-h-[60px] min-[1024px]:min-h-16 items-center gap-1 pr-[max(var(--page-padding),env(safe-area-inset-right))] pl-[max(var(--page-padding),env(safe-area-inset-left))]">
          <Link to="/" aria-label="Equity Lens home" className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 pr-2">
            <LogoMark className="size-10" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-xl font-extrabold tracking-tight max-[359px]:text-lg min-[600px]:text-2xl">Equity Lens</span>
              <span className="block truncate text-[0.72rem] font-medium text-header-muted">AI &amp; Health Equity</span>
            </span>
          </Link>
          <Tabs className="ml-6 hidden gap-1.5 min-[600px]:flex" />
          <HeaderControls />
        </div>
        {/* Home already leads with Learn, Assess and Apply, so the phone tab row is only shown on other pages. */}
        {pathname !== '/' && <Tabs className="grid grid-cols-3 gap-1 border-t border-white/10 px-2 py-1 min-[600px]:hidden" />}
      </header>

      <UpdateBanner />

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="mx-auto w-full max-w-[1200px] flex-1 pt-3 pr-[max(var(--page-padding),env(safe-area-inset-right))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[max(var(--page-padding),env(safe-area-inset-left))] outline-none min-[600px]:pt-4 min-[1024px]:pt-6"
      >
        <Outlet />
      </main>
    </div>
  )
}
