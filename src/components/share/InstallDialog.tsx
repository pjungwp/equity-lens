import { CheckCircle2, Download } from 'lucide-react'
import { useState, useSyncExternalStore } from 'react'
import { canPromptInstall, detectPlatform, isInstalled, promptInstall, subscribeInstall } from '../../app/install'
import { btnPrimary } from '../shared/Actions'
import { Modal } from './Modal'

const steps: Record<ReturnType<typeof detectPlatform>, { heading: string; items: string[] }> = {
  ios: {
    heading: 'On iPhone or iPad (Safari)',
    items: ['Tap the Share button at the bottom or top of Safari.', 'Scroll down and tap “Add to Home Screen”.', 'Tap “Add”. Equity Lens appears with your other apps.'],
  },
  android: {
    heading: 'On Android (Chrome)',
    items: ['Tap the ⋮ menu at the top right.', 'Tap “Install app” or “Add to Home screen”.', 'Confirm. Equity Lens appears with your other apps.'],
  },
  'mac-safari': {
    heading: 'On a Mac (Safari)',
    items: ['Open the File menu.', 'Choose “Add to Dock…”.', 'Click “Add”.'],
  },
  desktop: {
    heading: 'On a computer (Chrome or Edge)',
    items: ['Click the install icon at the right end of the address bar, or open the browser menu.', 'Choose “Install Equity Lens” (Edge: Apps → Install this site as an app).', 'Confirm. Equity Lens opens in its own window.'],
  },
}

export function InstallDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const promptable = useSyncExternalStore(subscribeInstall, canPromptInstall, () => false)
  const [result, setResult] = useState<string | null>(null)
  const installed = isInstalled()
  const s = steps[detectPlatform()]

  return (
    <Modal open={open} onClose={onClose} title="Download the app">
      {installed ? (
        <p className="flex items-center gap-2 text-ink">
          <CheckCircle2 className="size-5 text-learn" aria-hidden="true" /> You are already using the installed app.
        </p>
      ) : (
        <>
          <p className="text-sm text-ink-muted">
            Install Equity Lens on your phone or computer so it opens from your home screen or dock, like an app. It is free, needs
            no account, and keeps your progress on this device only. An internet connection is still needed.
          </p>
          {promptable && (
            <button
              type="button"
              className={`${btnPrimary} mt-4 w-full`}
              onClick={async () => {
                const r = await promptInstall()
                setResult(r === 'accepted' ? 'Installed. You can open Equity Lens from your apps.' : r === 'dismissed' ? 'Install cancelled.' : null)
              }}
            >
              <Download className="size-4" aria-hidden="true" /> Install Equity Lens
            </button>
          )}
          <p role="status" className="mt-2 text-sm text-learn">
            {result}
          </p>
          <div className="mt-4 rounded-2xl bg-surface-muted p-4">
            <h3 className="text-sm font-semibold text-ink">{promptable ? 'Or install it yourself' : s.heading}</h3>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ol>
          </div>
        </>
      )}
    </Modal>
  )
}
