import { CheckCircle2, Download, Monitor, MoreVertical, PlusSquare, Share, Smartphone, type LucideIcon } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { canPromptInstall, detectBrowser, detectPlatform, isInstalled, promptInstall, subscribeInstall } from '../../app/install'
import { btnPrimary } from '../shared/Actions'
import { Modal } from './Modal'

type Tab = 'iphone' | 'android' | 'computer'
type Step = { icon?: LucideIcon; text: string }
type Guide = { heading: string; steps: Step[]; note?: string }

const tabs: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: 'iphone', label: 'iPhone & iPad', icon: Smartphone },
  { id: 'android', label: 'Android', icon: Smartphone },
  { id: 'computer', label: 'Computer', icon: Monitor },
]

/** Step-by-step guides for every platform. The detected one opens first; all stay one tap away. */
function guidesFor(tab: Tab, browser: ReturnType<typeof detectBrowser>): Guide[] {
  if (tab === 'iphone') {
    const safari: Guide = {
      heading: 'Safari',
      steps: [
        { icon: Share, text: 'Tap the Share button (square with an arrow), at the bottom of the screen on iPhone or the top on iPad.' },
        { icon: PlusSquare, text: 'Scroll down and tap “Add to Home Screen”.' },
        { text: 'Tap “Add”. Equity Lens appears on your home screen.' },
      ],
    }
    const other: Guide = {
      heading: 'Chrome, Edge or Firefox on iPhone',
      steps: [
        { icon: Share, text: 'Tap the Share button in the address bar or menu.' },
        { icon: PlusSquare, text: 'Tap “Add to Home Screen”.' },
      ],
      note: 'Not listed? Open this page in Safari and follow the Safari steps.',
    }
    return browser === 'ios-other' ? [other, safari] : [safari, other]
  }
  if (tab === 'android') {
    const chrome: Guide = {
      heading: 'Chrome',
      steps: [
        { icon: MoreVertical, text: 'Tap the ⋮ menu at the top right.' },
        { icon: Download, text: 'Tap “Install app” (or “Add to Home screen”), then “Install”.' },
      ],
    }
    const samsung: Guide = {
      heading: 'Samsung Internet',
      steps: [
        { text: 'Tap the ≡ menu at the bottom right.' },
        { icon: PlusSquare, text: 'Tap “Add page to”, then “Home screen”, then “Add”.' },
      ],
    }
    const firefox: Guide = { heading: 'Firefox', steps: [{ icon: MoreVertical, text: 'Tap the ⋮ menu.' }, { icon: Download, text: 'Tap “Install” (or “Add to Home screen”).' }] }
    const order = browser === 'samsung' ? [samsung, chrome, firefox] : browser === 'firefox' ? [firefox, chrome, samsung] : [chrome, samsung, firefox]
    return order
  }
  const chromeEdge: Guide = {
    heading: 'Chrome or Edge',
    steps: [
      { icon: Download, text: 'Click the install icon at the right end of the address bar.' },
      { text: 'Or open the browser menu: Chrome “Cast, save and share → Install page as app”; Edge “Apps → Install this site as an app”.' },
    ],
  }
  const safariMac: Guide = { heading: 'Safari on a Mac', steps: [{ text: 'Open the File menu and choose “Add to Dock…”.' }, { text: 'Click “Add”.' }] }
  const firefox: Guide = { heading: 'Firefox', steps: [{ text: 'Desktop Firefox cannot install web apps. Use Chrome, Edge or Safari, or keep Equity Lens as a bookmark.' }] }
  return browser === 'safari' ? [safariMac, chromeEdge, firefox] : browser === 'firefox' ? [firefox, chromeEdge, safariMac] : [chromeEdge, safariMac, firefox]
}

function defaultTab(): Tab {
  const p = detectPlatform()
  return p === 'ios' ? 'iphone' : p === 'android' ? 'android' : 'computer'
}

export function InstallDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const promptable = useSyncExternalStore(subscribeInstall, canPromptInstall, () => false)
  const [result, setResult] = useState<string | null>(null)
  const [tab, setTab] = useState<Tab>(defaultTab)
  const installed = isInstalled()
  const browser = detectBrowser()
  const detected = defaultTab()
  const guides = guidesFor(tab, tab === detected ? browser : 'other')

  return (
    <Modal open={open} onClose={onClose} title="Download the app">
      {installed && (
        <p className="mb-3 flex items-center gap-2 text-ink">
          <CheckCircle2 className="size-5 text-learn" aria-hidden="true" /> You are already using the installed app.
        </p>
      )}
      <p className="text-sm text-ink-muted">Add Equity Lens to your home screen or dock. Free, no account, no app store.</p>
      {promptable && !installed && (
        <button
          type="button"
          className={`${btnPrimary} mt-3 w-full`}
          onClick={async () => {
            const r = await promptInstall()
            setResult(r === 'accepted' ? 'Installed. You can open Equity Lens from your apps.' : r === 'dismissed' ? 'Install cancelled.' : null)
          }}
        >
          <Download className="size-4" aria-hidden="true" /> Install Equity Lens
        </button>
      )}
      <p role="status" className="text-sm text-learn">
        {result}
      </p>

      <div role="tablist" aria-label="Device" className="mt-3 grid grid-cols-3 gap-1 rounded-full bg-surface-muted p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`install-tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="install-panel"
            onClick={() => setTab(t.id)}
            className={`min-h-11 rounded-full px-2 text-sm font-semibold transition-colors ${tab === t.id ? 'bg-primary text-on-accent shadow-soft' : 'text-ink-muted hover:text-ink'}`}
          >
            {t.label}
            {t.id === detected && <span className="sr-only"> (this device)</span>}
          </button>
        ))}
      </div>

      <div id="install-panel" role="tabpanel" aria-labelledby={`install-tab-${tab}`} className="mt-3 max-h-[50dvh] space-y-3 overflow-y-auto" tabIndex={0}>
        {guides.map((g, gi) => (
          <section key={g.heading} className={`rounded-2xl p-3 ${gi === 0 ? 'bg-surface-muted' : 'border border-line'}`}>
            <h3 className="text-sm font-bold text-ink">
              {g.heading}
              {gi === 0 && tab === detected && <span className="ml-2 text-xs font-semibold text-learn">This browser</span>}
            </h3>
            <ol className="mt-2 space-y-1.5 text-sm text-ink">
              {g.steps.map((st, i) => {
                const Icon = st.icon
                return (
                  <li key={st.text} className="flex items-start gap-2">
                    <span className="tabular grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-on-accent" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">
                      {Icon && <Icon className="mr-1 inline size-4 -translate-y-px text-primary" aria-hidden="true" />}
                      {st.text}
                    </span>
                  </li>
                )
              })}
            </ol>
            {g.note && <p className="mt-2 text-xs text-ink-muted">{g.note}</p>}
          </section>
        ))}
      </div>
    </Modal>
  )
}
