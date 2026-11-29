import { Download, Monitor, Moon, MoreVertical, QrCode, RefreshCw, Sun, Type } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../../app/AppProvider'
import avatar from '../../assets/avatar-96.webp'
import { useUpdates } from '../../app/UpdateContext'
import { APP_VERSION } from '../../content/curriculum'
import type { Preferences } from '../../types/schemas'
import { Popover, headerBtn } from './Popover'
import { secondaryNav } from './navItems'

// Dialogs (and the QR encoder) load only when first opened.
const ShareDialog = lazy(() => import('../share/ShareDialog').then((m) => ({ default: m.ShareDialog })))
const InstallDialog = lazy(() => import('../share/InstallDialog').then((m) => ({ default: m.InstallDialog })))

const sizes: { value: Preferences['textSize']; label: string; sample: string }[] = [
  { value: 'normal', label: 'Normal', sample: 'text-sm' },
  { value: 'large', label: 'Large', sample: 'text-base' },
  { value: 'extra-large', label: 'Extra large', sample: 'text-lg' },
]
const themes: { value: Preferences['theme']; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'Auto', icon: Monitor },
]

function Segmented<T extends string>({ legend, value, options, onChange }: { legend: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">{legend}</legend>
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-surface-muted p-1">
        {options.map((o) => (
          <label key={o.value} className="flex min-h-10 cursor-pointer items-center justify-center rounded-lg text-sm text-ink has-[:checked]:bg-surface-raised has-[:checked]:font-semibold has-[:checked]:shadow-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary">
            <input type="radio" className="sr-only" name={legend} checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function TextSizeChoice() {
  const { preferences, setPreferences } = useApp()
  return <Segmented legend="Text size" value={preferences.textSize} options={sizes} onChange={(textSize) => setPreferences({ textSize })} />
}

export function HeaderControls() {
  const { preferences, setPreferences } = useApp()
  const { check, checking, available } = useUpdates()
  const [dialog, setDialog] = useState<'share' | 'install' | null>(null)
  const [checkMsg, setCheckMsg] = useState('')

  return (
    <div className="ml-auto flex items-center">
      <button type="button" className={headerBtn} aria-label="Download" title="Download" aria-haspopup="dialog" onClick={() => setDialog('install')}>
        <Download className="size-5" aria-hidden="true" />
      </button>
      <button type="button" className={headerBtn} aria-label="Share" title="Share" aria-haspopup="dialog" onClick={() => setDialog('share')}>
        <QrCode className="size-5" aria-hidden="true" />
      </button>
      <Popover label="Text size" icon={<Type className="size-5" aria-hidden="true" />} className="max-[439px]:hidden min-[640px]:max-[767px]:hidden">
        {() => <TextSizeChoice />}
      </Popover>
      <Popover label="More" icon={<MoreVertical className="size-5" aria-hidden="true" />}>
        {(close) => (
          <div className="space-y-4">
            <Segmented
              legend="Theme"
              value={preferences.theme}
              options={themes}
              onChange={(theme) => setPreferences({ theme })}
            />
            <div className="min-[440px]:max-[639px]:hidden min-[768px]:hidden">
              <TextSizeChoice />
            </div>
            <nav aria-label="More">
              <ul className="-mx-1">
                {secondaryNav.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.to}>
                      <NavLink to={item.to} onClick={close} className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm text-ink hover:bg-surface-muted">
                        <Icon className="size-4 text-ink-muted" aria-hidden="true" />
                        {item.label}
                      </NavLink>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <div className="flex items-center justify-between gap-2 border-t border-line pt-3 text-xs text-ink-muted">
              <span className="tabular">Version {APP_VERSION}</span>
              <button
                type="button"
                disabled={checking}
                onClick={async () => setCheckMsg((await check()) ? 'Update available' : 'Up to date')}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line px-3 font-semibold text-ink"
              >
                <RefreshCw className={`size-3.5 ${checking ? 'animate-spin' : ''}`} aria-hidden="true" />
                {available ? 'Update available' : checkMsg || 'Check for updates'}
              </button>
            </div>
          </div>
        )}
      </Popover>
      <Link to="/about" className={`${headerBtn} max-[379px]:hidden`} aria-label="About" title="About">
        <img src={avatar} alt="" width={96} height={96} decoding="async" className="size-8 rounded-full ring-2 ring-white/70" />
      </Link>
      <Suspense fallback={null}>
        {dialog === 'share' && <ShareDialog open onClose={() => setDialog(null)} />}
        {dialog === 'install' && <InstallDialog open onClose={() => setDialog(null)} />}
      </Suspense>
    </div>
  )
}
