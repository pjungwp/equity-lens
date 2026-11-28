import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { CopyButton, PrivacyReminder, TextArea } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { mcqChecklist } from '../../content/toolkit/connectTeach'

type Answer = 'yes' | 'no' | 'unsure'

export function McqChecklist() {
  const [item, setItem] = useState('')
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const summary = [
    'MCQ review checklist (Equity Lens)',
    item ? `\nItem:\n${item}\n` : '',
    ...mcqChecklist.map((c) => `- ${c.text} ${answers[c.id] ? `[${answers[c.id]}]` : '[not answered]'}`),
  ].join('\n')

  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <PrivacyReminder />
      <TextArea label="Question stem and options (optional)" value={item} onChange={setItem} rows={5} />
      <ul className="space-y-3">
        {mcqChecklist.map((c) => (
          <li key={c.id} className="rounded-xl border border-line bg-surface p-4">
            <fieldset>
              <legend className="text-sm text-ink">{c.text}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(['yes', 'no', 'unsure'] as const).map((a) => (
                  <label key={a} className="flex min-h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink has-[:checked]:border-apply has-[:checked]:bg-apply-soft">
                    <input type="radio" name={c.id} checked={answers[c.id] === a} onChange={() => setAnswers((s) => ({ ...s, [c.id]: a }))} />
                    {a === 'yes' ? 'Yes' : a === 'no' ? 'No' : 'Unsure'}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={summary} label="Copy review" />
      </div>
      <AiPromptPanel
        label="Create prompt for an AI item review"
        build={() => {
          const t = promptTemplates.find((x) => x.id === 'mcq-audit')!
          return buildPrompt(t, { ...defaultValues(t), text: item })
        }}
      />
    </div>
  )
}
