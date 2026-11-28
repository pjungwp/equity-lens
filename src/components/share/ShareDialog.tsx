import { Download, Share2 } from 'lucide-react'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CopyButton, btnPrimary, btnSecondary } from '../shared/Actions'
import { Modal } from './Modal'
import { QrCode, qrPngDataUrl } from './QrCode'

export function ShareDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { pathname } = useLocation()
  const [thisPage, setThisPage] = useState(false)
  const origin = window.location.origin
  const url = thisPage && pathname !== '/' ? origin + pathname : origin + '/'
  const canNativeShare = typeof navigator.share === 'function'

  const downloadQr = () => {
    const a = document.createElement('a')
    a.href = qrPngDataUrl(url)
    a.download = thisPage && pathname !== '/' ? `equity-lens${pathname.replace(/\//g, '-')}-qr.png` : 'equity-lens-qr.png'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  return (
    <Modal open={open} onClose={onClose} title="Share Equity Lens">
      <p className="text-sm text-ink-muted">Scan with a phone camera to open the app. The code is made on this device; no tracking is added to the link.</p>
      <div className="mx-auto mt-4 w-56 overflow-hidden rounded-2xl border border-line">
        <QrCode value={url} className="block w-full" label={`QR code for ${url}`} />
      </div>
      <p className="mt-3 break-all text-center text-sm font-medium text-ink">{url}</p>
      {pathname !== '/' && (
        <label className="mt-3 flex items-center justify-center gap-2 text-sm text-ink">
          <input type="checkbox" checked={thisPage} onChange={(e) => setThisPage(e.target.checked)} className="size-4 accent-[var(--el-learn)]" />
          Link to this page instead of the home page
        </label>
      )}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <CopyButton text={url} label="Copy link" />
        <button type="button" className={btnSecondary} onClick={downloadQr}>
          <Download className="size-4" aria-hidden="true" /> Download QR code
        </button>
        {canNativeShare && (
          <button
            type="button"
            className={btnPrimary}
            onClick={() => navigator.share({ title: 'Equity Lens', text: 'AI, systemic bias and health equity: learn, assess, apply.', url }).catch(() => {})}
          >
            <Share2 className="size-4" aria-hidden="true" /> Share…
          </button>
        )}
      </div>
    </Modal>
  )
}
