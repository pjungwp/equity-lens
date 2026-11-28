import { Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import { copyText, downloadFile } from '../../engines/exportEngine'

export const btnBase = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold disabled:opacity-40 disabled:pointer-events-none'
export const btnPrimary = `${btnBase} bg-brand text-on-accent shadow-soft transition hover:-translate-y-px hover:shadow-lift`
export const btnSecondary = `${btnBase} border border-line bg-surface-raised text-ink transition hover:border-ink-muted`

export function CopyButton({ text, label = 'Copy', className = btnSecondary }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle')
  return (
    <>
      <button
        type="button"
        className={className}
        disabled={!text}
        onClick={async () => {
          setState((await copyText(text)) ? 'ok' : 'fail')
          setTimeout(() => setState('idle'), 2500)
        }}
      >
        {state === 'ok' ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {state === 'ok' ? 'Copied' : label}
      </button>
      <span role="status" className="sr-only">
        {state === 'ok' ? 'Copied to clipboard' : state === 'fail' ? 'Copy failed. Select the text and copy it manually.' : ''}
      </span>
    </>
  )
}

export function DownloadButton({
  filename,
  content,
  mime,
  label = 'Download',
}: {
  filename: string
  content: string | (() => string)
  mime?: string
  label?: string
}) {
  return (
    <button
      type="button"
      className={btnSecondary}
      onClick={() => downloadFile(filename, typeof content === 'function' ? content() : content, mime)}
    >
      <Download className="size-4" aria-hidden="true" /> {label}
    </button>
  )
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 6,
  placeholder,
  hint,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  rows?: number
  placeholder?: string
  hint?: string
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      {hint && <span className="mt-0.5 block text-xs text-ink-muted">{hint}</span>}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-line bg-surface p-3 text-ink placeholder:text-ink-muted/70 focus:border-learn"
      />
    </label>
  )
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  )
}

export const inputClass = 'min-h-11 w-full rounded-xl border border-line bg-surface px-3 text-ink'

export function PrivacyReminder() {
  return (
    <p className="rounded-xl bg-warn-soft px-4 py-3 text-sm text-warn-ink">
      Do not enter patient names, dates, record numbers or other identifying details. Text you type stays in this browser tab
      and is not saved.
    </p>
  )
}
