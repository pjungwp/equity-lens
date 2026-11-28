import { Sparkles } from 'lucide-react'
import { useId, useState } from 'react'
import { CopyButton, btnPrimary, btnSecondary } from './Actions'

/**
 * Wherever a task would benefit from AI, Equity Lens does not call an AI service.
 * Instead this button creates a ready-to-copy prompt the user pastes into their own AI tool.
 * `build` runs when the button is pressed, so the prompt reflects the current inputs.
 */
export function AiPromptPanel({
  build,
  label = 'Create prompt for your AI',
  description,
}: {
  build: () => string
  label?: string
  description?: string
}) {
  const [prompt, setPrompt] = useState<string | null>(null)
  const id = useId()
  return (
    <div className="rounded-2xl border border-dashed border-apply/50 bg-apply-soft/40 p-4">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={btnPrimary} onClick={() => setPrompt(build())} aria-controls={prompt ? id : undefined} aria-expanded={!!prompt}>
          <Sparkles className="size-4" aria-hidden="true" /> {prompt ? 'Update prompt' : label}
        </button>
        {prompt && (
          <button type="button" className={btnSecondary} onClick={() => setPrompt(null)}>
            Hide
          </button>
        )}
      </div>
      {description && <p className="mt-2 text-sm text-ink-muted">{description}</p>}
      {prompt && (
        <div className="mt-3 space-y-2">
          <label htmlFor={id} className="text-sm font-medium text-ink">
            Copy this into ChatGPT, Claude, Gemini, Copilot or another AI tool
          </label>
          <textarea
            id={id}
            readOnly
            value={prompt}
            rows={Math.min(16, prompt.split('\n').length + 2)}
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-xl border border-line bg-surface p-3 font-mono text-sm text-ink"
          />
          <div className="flex flex-wrap items-center gap-2">
            <CopyButton text={prompt} label="Copy prompt" />
            <p className="text-xs text-ink-muted">
              Pasting sends the text to that service. Do not include patient identifiers. Review every AI response before use.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
