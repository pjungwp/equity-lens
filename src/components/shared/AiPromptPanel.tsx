import { Check, Info, Sparkles } from 'lucide-react'
import { useId, useState } from 'react'
import { copyText } from '../../engines/exportEngine'
import { btnPrimary, btnSecondary } from './Actions'

/**
 * Wherever a task would benefit from AI, Equity Lens does not call an AI service.
 * "Copy prompt" builds a prompt from the current inputs, copies it, and shows it in a
 * field the user can also select by hand, to paste into their own AI tool.
 */
export function AiPromptPanel({ build, description }: { build: () => string; description?: string }) {
  const [prompt, setPrompt] = useState<string | null>(null)
  const [copied, setCopied] = useState<'ok' | 'fail' | null>(null)
  const id = useId()
  const make = async () => {
    const p = build()
    setPrompt(p)
    setCopied((await copyText(p)) ? 'ok' : 'fail')
  }
  return (
    <div className="rounded-(--radius-card) border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={btnPrimary} onClick={make} aria-controls={prompt ? id : undefined} aria-expanded={!!prompt}>
          {copied === 'ok' ? <Check className="size-4" aria-hidden="true" /> : <Sparkles className="size-4" aria-hidden="true" />}
          {copied === 'ok' ? 'Copied' : 'Copy prompt'}
        </button>
        {prompt && (
          <button
            type="button"
            className={btnSecondary}
            onClick={() => {
              setPrompt(null)
              setCopied(null)
            }}
          >
            Hide
          </button>
        )}
        <span className="text-sm text-ink-muted">Go further with your own AI</span>
        {description && (
          <details className="w-full text-sm text-ink-muted">
            <summary className="inline-flex cursor-pointer items-center gap-1">
              <Info className="size-4" aria-hidden="true" /> Why use AI here
            </summary>
            <p className="mt-1">{description}</p>
          </details>
        )}
      </div>
      <p role="status" className="sr-only">
        {copied === 'ok' ? 'Prompt copied to clipboard' : copied === 'fail' ? 'Copy failed. Select the prompt text and copy it manually.' : ''}
      </p>
      {prompt && (
        <div className="mt-3 space-y-2">
          <label htmlFor={id} className="text-sm font-medium text-ink">
            Prompt {copied === 'fail' && '(select and copy)'}
          </label>
          <textarea
            id={id}
            readOnly
            value={prompt}
            rows={Math.min(14, prompt.split('\n').length + 2)}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-xl border border-line bg-surface-muted p-3 font-mono text-sm text-ink"
          />
          <p className="text-xs text-ink-muted">Pasting sends the text to that service. No patient identifiers. Review every response.</p>
        </div>
      )}
    </div>
  )
}
