import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { CopyButton, DownloadButton, Field, btnSecondary, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import type { ChecklistSection } from '../../content/toolkit/governance'

type Answer = 'yes' | 'no' | 'unknown'

export function summarizeChecklist(sections: ChecklistSection[], answers: Record<string, Answer>) {
  const items = sections.flatMap((s) => s.items)
  return {
    documented: items.filter((i) => answers[i.id] === 'yes').length,
    gaps: items.filter((i) => answers[i.id] === 'no').length,
    unknown: items.filter((i) => answers[i.id] === 'unknown').length,
    unanswered: items.filter((i) => !answers[i.id]).length,
  }
}

export function Checklist({ title, sections }: { title: string; sections: ChecklistSection[] }) {
  const [tool, setTool] = useState('')
  const [answers, setAnswers] = useState<Record<string, Answer>>({})
  const [notes, setNotes] = useState<Record<string, string>>({})
  const s = summarizeChecklist(sections, answers)
  const label = (a?: Answer) => (a === 'yes' ? 'Documented' : a === 'no' ? 'Gap' : a === 'unknown' ? 'Unknown' : 'Not answered')

  const summary = () =>
    [
      `${title}${tool ? `: ${tool}` : ''}`,
      `Documented ${s.documented} · Gaps ${s.gaps} · Unknown ${s.unknown}${s.unanswered ? ` · Not answered ${s.unanswered}` : ''}`,
      '',
      ...sections.flatMap((sec) => [
        sec.title.toUpperCase(),
        ...sec.items.map((i) => `- ${i.text} ${label(answers[i.id])}${notes[i.id] ? ` (${notes[i.id]})` : ''}`),
        '',
      ]),
      'For discussion. Gaps and unknowns are questions to raise, not a verdict.',
      'Educational discussion aid, not a validated approval or accreditation instrument.',
    ].join('\n')

  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <Field label="Tool under review (optional)">
        <input className={inputClass} value={tool} onChange={(e) => setTool(e.target.value)} placeholder="e.g. sepsis early-warning model" />
      </Field>
      {sections.map((sec) => (
        <section key={sec.id} aria-labelledby={`sec-${sec.id}`} className="rounded-(--radius-card) border border-line bg-surface shadow-soft p-4">
          <h3 id={`sec-${sec.id}`} className="font-semibold text-ink">
            {sec.title}
          </h3>
          <ul className="mt-3 space-y-4">
            {sec.items.map((i) => (
              <li key={i.id}>
                <fieldset>
                  <legend className="text-sm text-ink">{i.text}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(['yes', 'no', 'unknown'] as const).map((a) => (
                      <label key={a} className="flex min-h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink has-[:checked]:border-apply has-[:checked]:bg-apply-soft">
                        <input type="radio" name={i.id} checked={answers[i.id] === a} onChange={() => setAnswers((x) => ({ ...x, [i.id]: a }))} />
                        {a === 'yes' ? 'Yes' : a === 'no' ? 'No' : 'Unknown'}
                      </label>
                    ))}
                  </div>
                  <input
                    aria-label={`Notes: ${i.text}`}
                    className={`${inputClass} mt-2`}
                    placeholder="Notes or source (optional)"
                    value={notes[i.id] ?? ''}
                    onChange={(e) => setNotes((x) => ({ ...x, [i.id]: e.target.value }))}
                  />
                </fieldset>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <dl className="grid grid-cols-3 gap-3 text-center" aria-live="polite">
        {[
          ['Documented', s.documented],
          ['Gaps', s.gaps],
          ['Unknown', s.unknown],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-surface-muted p-3">
            <dt className="text-xs text-ink-muted">{k}</dt>
            <dd className="text-2xl font-semibold tabular-nums text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={summary()} label="Copy committee discussion summary" />
        <DownloadButton filename="ai-checklist.txt" content={summary} />
        <button type="button" className={btnSecondary} onClick={() => { setAnswers({}); setNotes({}) }}>
          Reset
        </button>
      </div>
      <AiPromptPanel
        label="Create prompt to prepare committee questions"
        description="Paste vendor documentation after the prompt to find what it does and does not say."
        build={() => {
          const t = promptTemplates.find((x) => x.id === 'vendor-review')!
          const open = sections.flatMap((sec) => sec.items).filter((i) => answers[i.id] !== 'yes').map((i) => `- ${i.text}`)
          return `${buildPrompt(t, { ...defaultValues(t), tool: tool || 'clinical AI tool' })}${open.length ? `\n\nOur checklist still has these open questions:\n${open.join('\n')}` : ''}`
        }}
      />
      <p className="text-xs text-ink-muted">
        Educational discussion aid, not a validated approval or accreditation instrument. No overall safety score is
        calculated and no adoption recommendation is made.
      </p>
    </div>
  )
}
