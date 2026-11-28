import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { CopyButton, DownloadButton, Field, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { vendorQuestionBank } from '../../content/toolkit/governance'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt } from '../../engines/promptBuilder'

export function VendorQuestions() {
  const [tool, setTool] = useState('')
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(vendorQuestionBank.flatMap((t) => t.questions.map((q) => [q, true]))),
  )
  const chosen = vendorQuestionBank.map((t) => ({ ...t, questions: t.questions.filter((q) => selected[q]) })).filter((t) => t.questions.length)
  const text = [`Questions for the vendor${tool ? ` of ${tool}` : ''}`, '', ...chosen.flatMap((t) => [t.topic.toUpperCase(), ...t.questions.map((q) => `- ${q}`), ''])].join('\n')
  const tpl = promptTemplates.find((t) => t.id === 'vendor-review')!

  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <Field label="Tool under consideration (optional)">
        <input className={inputClass} value={tool} onChange={(e) => setTool(e.target.value)} />
      </Field>
      {vendorQuestionBank.map((t) => (
        <fieldset key={t.topic} className="rounded-(--radius-card) border border-line bg-surface shadow-soft p-4">
          <legend className="px-1 font-semibold text-ink">{t.topic}</legend>
          <div className="mt-1 space-y-1">
            {t.questions.map((q) => (
              <label key={q} className="flex min-h-10 items-start gap-2 text-sm text-ink">
                <input type="checkbox" className="mt-1" checked={!!selected[q]} onChange={(e) => setSelected((s) => ({ ...s, [q]: e.target.checked }))} />
                {q}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="flex flex-wrap gap-2">
        <CopyButton text={text} label="Copy questions" />
        <DownloadButton filename="vendor-questions.txt" content={text} />
      </div>
      <AiPromptPanel
        label="Create prompt to review vendor documentation"
        description="Paste the vendor’s model card or documentation into your AI tool after this prompt to find gaps."
        build={() => buildPrompt(tpl, { tool: tool || 'clinical AI tool', text: '' })}
      />
    </div>
  )
}
