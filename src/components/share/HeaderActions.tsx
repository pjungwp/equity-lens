import { Download, QrCode as QrIcon } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'

// The dialogs (and the QR encoder) load only when first opened.
const ShareDialog = lazy(() => import('./ShareDialog').then((m) => ({ default: m.ShareDialog })))
const InstallDialog = lazy(() => import('./InstallDialog').then((m) => ({ default: m.InstallDialog })))

export function HeaderActions({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState<'share' | 'install' | null>(null)
  const cls = compact
    ? 'grid size-10 place-items-center rounded-lg text-ink-muted hover:bg-surface'
    : 'inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-surface-raised px-3 text-xs font-semibold text-ink transition hover:border-ink-muted'
  return (
    <>
      <button type="button" className={cls} onClick={() => setOpen('share')} aria-label={compact ? 'Share (QR code)' : undefined} aria-haspopup="dialog">
        <QrIcon className={compact ? 'size-5' : 'size-4'} aria-hidden="true" />
        {!compact && 'Share'}
      </button>
      <button type="button" className={cls} onClick={() => setOpen('install')} aria-label={compact ? 'Download the app' : undefined} aria-haspopup="dialog">
        <Download className={compact ? 'size-5' : 'size-4'} aria-hidden="true" />
        {!compact && 'Download app'}
      </button>
      <Suspense fallback={null}>
        {open === 'share' && <ShareDialog open onClose={() => setOpen(null)} />}
        {open === 'install' && <InstallDialog open onClose={() => setOpen(null)} />}
      </Suspense>
    </>
  )
}
