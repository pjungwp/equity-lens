import { CheckCircle2, XCircle } from 'lucide-react'
import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { btnSecondary } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { factAssumptionItems, reflectionScenarios, type StatementKind } from '../../content/toolkit/reflect'

export function FactAssumption() {
  const [answers, setAnswers] = useState<Record<string, StatementKind>>({})
  const answered = Object.keys(answers).length
  const correct = factAssumptionItems.filter((i) => answers[i.id] === i.answer).length

  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <p className="text-sm text-ink-muted">
        Sort each statement from these synthetic scenarios into a documented fact or an assumption.
      </p>
      <p className="text-sm font-medium text-ink" aria-live="polite">
        {answered} of {factAssumptionItems.length} sorted · {correct} matching the suggested answer
      </p>
      <ul className="space-y-3">
        {factAssumptionItems.map((item) => {
          const a = answers[item.id]
          const scenario = reflectionScenarios.find((s) => s.id === item.scenario)
          return (
            <li key={item.id} className="rounded-xl border border-line bg-surface p-4">
              <p className="text-xs text-ink-muted">{scenario?.title}</p>
              <p className="mt-1 text-ink">“{item.statement}”</p>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Classify statement">
                {(['fact', 'assumption'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={a === k}
                    onClick={() => setAnswers((s) => ({ ...s, [item.id]: k }))}
                    className={`min-h-10 rounded-xl border px-4 text-sm font-medium ${a === k ? 'border-apply bg-apply-soft text-ink' : 'border-line text-ink-muted'}`}
                  >
                    {k === 'fact' ? 'Fact' : 'Assumption'}
                  </button>
                ))}
              </div>
              {a && (
                <p className={`mt-3 flex gap-2 text-sm ${a === item.answer ? 'text-learn' : 'text-assess'}`}>
                  {a === item.answer ? <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" /> : <XCircle className="size-4 shrink-0" aria-hidden="true" />}
                  <span className="text-ink">
                    <span className="font-semibold">Suggested: {item.answer === 'fact' ? 'Fact' : 'Assumption'}. </span>
                    {item.explanation}
                  </span>
                </p>
              )}
            </li>
          )
        })}
      </ul>
      <AiPromptPanel
        label="Create prompt to sort facts in my own case"
        description="Paste a de-identified case summary after the prompt and your AI tool will separate facts from assumptions."
        build={() => {
          const t = promptTemplates.find((x) => x.id === 'assumption-audit')!
          return buildPrompt(t, defaultValues(t))
        }}
      />
      {answered > 0 && (
        <button type="button" className={btnSecondary} onClick={() => setAnswers({})}>
          Start over
        </button>
      )}
    </div>
  )
}
