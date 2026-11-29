import { Sparkles } from 'lucide-react'

/** Short note that Copy prompt plus the user's own AI goes beyond the built-in rule-based checks. */
export function AiTip({ toneText = 'text-primary' }: { toneText?: string }) {
  return (
    <p className="flex items-start gap-2 text-sm text-ink-muted">
      <Sparkles className={`mt-0.5 size-4 shrink-0 ${toneText}`} aria-hidden="true" />
      <span>
        <b className="text-ink">Go further with AI.</b> These checks follow fixed word lists and rules. Tap <b className="text-ink">Copy prompt</b> and
        paste it into your own AI tool (such as ChatGPT or Claude) to weigh context, suggest rewrites and explain its reasoning. Remove
        identifiers first and review every answer.
      </span>
    </p>
  )
}
