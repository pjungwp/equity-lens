import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { CopyButton, DownloadButton, Field, PrivacyReminder, TextArea, btnSecondary, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { neutralDocumentation, reflectionScenarios, reflectionSteps, structuralBarriers } from '../../content/toolkit/reflect'

export function ReflectionTool() {
  const [scenarioId, setScenarioId] = useState(reflectionScenarios[0].id)
  const [own, setOwn] = useState('')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [barriers, setBarriers] = useState<string[]>([])
  const [step, setStep] = useState(0)
  const scenario = reflectionScenarios.find((s) => s.id === scenarioId)
  const summary = scenarioId === 'own' ? own : (scenario?.summary ?? '')

  const text = () =>
    [
      'Equity Lens guided clinical reflection (educational use, not clinical decision support)',
      '',
      `SCENARIO: ${summary}`,
      '',
      ...reflectionSteps.map((s) => `${s.title.toUpperCase()}: ${s.prompt}\n${answers[s.id] || '(no response)'}\n`),
      `STRUCTURAL FACTORS TO EXPLORE: ${barriers.length ? barriers.join('; ') : 'none selected'}`,
    ].join('\n')

  const current = reflectionSteps[step]

  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <p className="text-sm text-ink-muted">
        Work through six questions before finalizing a plan. The tool does not suggest diagnoses, treatments or risk scores.
      </p>
      <Field label="Scenario">
        <select className={inputClass} value={scenarioId} onChange={(e) => setScenarioId(e.target.value)}>
          {reflectionScenarios.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title} (synthetic)
            </option>
          ))}
          <option value="own">My own de-identified scenario</option>
        </select>
      </Field>
      {scenarioId === 'own' ? (
        <>
          <PrivacyReminder />
          <TextArea label="Brief de-identified summary" value={own} onChange={setOwn} rows={3} />
        </>
      ) : (
        <p className="rounded-xl bg-surface-muted p-4 text-ink">{summary}</p>
      )}

      <ol className="flex flex-wrap gap-2" aria-label="Reflection steps">
        {reflectionSteps.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => setStep(i)}
              aria-current={i === step ? 'step' : undefined}
              className={`min-h-10 rounded-full border px-3 text-sm ${i === step ? 'border-apply bg-apply-soft text-ink' : answers[s.id] ? 'border-line text-ink' : 'border-line text-ink-muted'}`}
            >
              {i + 1}. {s.title}
            </button>
          </li>
        ))}
      </ol>
      <div className="rounded-(--radius-card) border border-line bg-surface shadow-soft p-4">
        <TextArea
          label={`${step + 1}. ${current.title}: ${current.prompt}`}
          value={answers[current.id] ?? ''}
          onChange={(v) => setAnswers((a) => ({ ...a, [current.id]: v }))}
          rows={4}
        />
        {current.id === 'contextualize' && (
          <fieldset className="mt-4">
            <legend className="text-sm font-medium text-ink">Structural barriers checklist</legend>
            <div className="mt-2 grid gap-1 sm:grid-cols-2">
              {structuralBarriers.map((b) => (
                <label key={b} className="flex min-h-10 items-center gap-2 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={barriers.includes(b)}
                    onChange={(e) => setBarriers((x) => (e.target.checked ? [...x, b] : x.filter((y) => y !== b)))}
                  />
                  {b}
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-muted">Ask about these respectfully; do not assume any applies.</p>
          </fieldset>
        )}
        <div className="mt-4 flex justify-between gap-2">
          <button type="button" className={btnSecondary} disabled={step === 0} onClick={() => setStep(step - 1)}>
            Previous
          </button>
          <button type="button" className={btnSecondary} disabled={step === reflectionSteps.length - 1} onClick={() => setStep(step + 1)}>
            Next step
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <CopyButton text={text()} label="Copy reflection" />
        <DownloadButton filename="reflection.txt" content={text} />
      </div>

      <AiPromptPanel
        label="Create prompt for reflective feedback"
        description="Ask your AI tool to act as a reflective colleague on your answers. It will not make the clinical decision."
        build={() => {
          const t = promptTemplates.find((x) => x.id === 'assumption-audit')!
          return `${buildPrompt(t, { ...defaultValues(t), summary })}\n\nMY REFLECTION SO FAR\n${reflectionSteps.map((s) => `${s.title}: ${answers[s.id] || '(blank)'}`).join('\n')}\nStructural factors I am considering: ${barriers.join('; ') || 'none yet'}`
        }}
      />

      <details className="rounded-xl border border-line bg-surface">
        <summary className="min-h-11 cursor-pointer px-4 py-3 text-sm font-semibold text-ink">Neutral documentation templates</summary>
        <ul className="space-y-3 border-t border-line p-4 text-sm">
          {neutralDocumentation.map((d) => (
            <li key={d.label}>
              <p className="text-ink-muted line-through decoration-apply">{d.label}</p>
              <p className="text-ink">{d.instead}</p>
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}
