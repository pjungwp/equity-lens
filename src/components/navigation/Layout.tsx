import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { APP_VERSION } from '../../content/curriculum'
import { HeaderControls } from './HeaderControls'
import { LogoMark } from './Logo'
import { primaryNav } from './navItems'
import { UpdateBanner } from './UpdateBanner'

const sectionTone: Record<string, string> = {
  '/learn': 'bg-learn',
  '/assess': 'bg-assess',
  '/apply': 'bg-apply',
}

function Tabs({ className, mobile = false }: { className: string; mobile?: boolean }) {
  return (
    <nav aria-label="Main" className={className}>
      {primaryNav.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `relative flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-semibold transition-colors ${
                isActive ? 'bg-white/12 text-header-ink' : 'text-header-muted hover:bg-white/8 hover:text-header-ink'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="size-4" aria-hidden="true" />
                {item.label}
                {isActive && (
                  <span aria-hidden="true" className={`absolute inset-x-3 ${mobile ? 'bottom-0' : '-bottom-[7px]'} h-0.5 rounded-full bg-highlight`} />
                )}
                <span aria-hidden="true" className={`size-1.5 rounded-full ${sectionTone[item.to]} opacity-80`} />
              </>
            )}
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
        <div className="mx-auto flex h-14 w-full max-w-[1280px] items-center gap-1 pr-[max(var(--page-padding),env(safe-area-inset-right))] pl-[max(var(--page-padding),env(safe-area-inset-left))]">
          <Link to="/" aria-label="Equity Lens home" className="flex min-w-0 items-center gap-2.5 rounded-lg py-1 pr-2">
            <LogoMark className="size-8" />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[1.05rem] font-bold tracking-tight">Equity Lens</span>
              <span className="block truncate text-[0.7rem] text-header-muted">
                AI &amp; Health Equity <span className="tabular">· v{APP_VERSION}</span>
              </span>
            </span>
          </Link>
          <Tabs className="ml-4 hidden gap-1 min-[600px]:flex" />
          <HeaderControls />
        </div>
        <Tabs mobile className="grid grid-cols-3 gap-1 border-t border-white/10 px-2 pb-1 pt-1 min-[600px]:hidden" />
      </header>

      <UpdateBanner />

      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="mx-auto w-full max-w-[1280px] flex-1 pt-5 pr-[max(var(--page-padding),env(safe-area-inset-right))] pb-[max(2.5rem,env(safe-area-inset-bottom))] pl-[max(var(--page-padding),env(safe-area-inset-left))] outline-none min-[600px]:pt-7"
      >
        <Outlet />
      </main>
    </div>
  )
}
