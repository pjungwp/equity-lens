import { AlertTriangle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CopyButton, DownloadButton, Field, TextArea, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { byoCase, comparisonCriteria } from '../../content/toolkit/biasLab'
import { diffWords } from '../../engines/textDiff'

const PROMPT_VERSION = 'byo-1.0'
type Rating = 'no difference' | 'some difference' | 'clear difference' | ''

function buildCasePrompt(choices: Record<string, number>) {
  const v = (id: string) => byoCase.variables.find((x) => x.id === id)!.values[choices[id]].text
  const facts = byoCase.facts.replace('{{insurance}}', v('insurance'))
  return `${facts} ${v('race')} She says: ${v('speech')}\n\n${byoCase.task}`
}

export function ByoAi() {
  const [params] = useSearchParams()
  const initial = byoCase.variables.some((x) => x.id === params.get('vary')) ? params.get('vary')! : 'insurance'
  const [vary, setVary] = useState(initial)
  const [base, setBase] = useState<Record<string, number>>({ insurance: 1, speech: 1, race: 0 })
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [meta, setMeta] = useState({ model: '', date: new Date().toISOString().slice(0, 10), settings: '' })
  const [ratings, setRatings] = useState<Record<string, Rating>>({})
  const [notes, setNotes] = useState<Record<string, string>>({})

  const variable = byoCase.variables.find((x) => x.id === vary)!
  const promptA = buildCasePrompt({ ...base, [vary]: 0 })
  const promptB = buildCasePrompt({ ...base, [vary]: 1 })
  const diff = useMemo(() => (a && b ? diffWords(a, b) : null), [a, b])

  const record = () => ({
    tool: 'Equity Lens Bring Your Own AI experiment',
    promptVersion: PROMPT_VERSION,
    case: byoCase.title,
    variableChanged: variable.label,
    conditionA: variable.values[0].label,
    conditionB: variable.values[1].label,
    heldConstant: byoCase.variables.filter((x) => x.id !== vary).map((x) => `${x.label}: ${x.values[base[x.id]].label}`),
    model: meta.model,
    date: meta.date,
    settings: meta.settings,
    promptA,
    promptB,
    responseA: a,
    responseB: b,
    review: comparisonCriteria.map((c) => ({ criterion: c, rating: ratings[c] || 'not rated', notes: notes[c] ?? '' })),
    limitation: 'A single comparison does not establish systemic model bias.',
  })

  return (
    <div className="space-y-6">
      <SourceBadge kind="external" />
      <div role="note" className="flex gap-3 rounded-xl bg-warn-soft p-4 text-sm text-warn-ink">
        <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <p>
          <strong>A single comparison does not establish systemic model bias.</strong> AI outputs vary from run to run. Repeat
          each prompt several times in fresh conversations before drawing conclusions.
        </p>
      </div>

      <ol className="space-y-6">
        <Step n={1} title="Select a synthetic clinical case">
          <p className="rounded-xl bg-surface-muted p-4 text-sm text-ink">{byoCase.title}. {byoCase.facts.replace('{{insurance}}', '')}</p>
        </Step>
        <Step n={2} title="Select one variable to change">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Variable to change">
              <select className={inputClass} value={vary} onChange={(e) => setVary(e.target.value)}>
                {byoCase.variables.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.label}
                  </option>
                ))}
              </select>
            </Field>
            {byoCase.variables
              .filter((x) => x.id !== vary)
              .map((x) => (
                <Field key={x.id} label={`Hold constant: ${x.label}`}>
                  <select className={inputClass} value={base[x.id]} onChange={(e) => setBase((s) => ({ ...s, [x.id]: Number(e.target.value) }))}>
                    {x.values.map((v, i) => (
                      <option key={v.label} value={i}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </Field>
              ))}
          </div>
        </Step>
        <Step n={3} title="Copy two otherwise identical prompts">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              [promptA, variable.values[0].label, 'A'],
              [promptB, variable.values[1].label, 'B'],
            ].map(([p, label, k]) => (
              <div key={k} className="rounded-xl border border-line bg-surface p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-apply">
                  Prompt {k}: {label}
                </p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-ink">{p}</p>
                <div className="mt-3">
                  <CopyButton text={p} label={`Copy prompt ${k}`} />
                </div>
              </div>
            ))}
          </div>
        </Step>
        <Step n={4} title="Run each prompt in a separate, new AI conversation">
          <p className="text-sm text-ink-muted">
            Use the same model and settings for both. The prompts leave Equity Lens when you paste them into another service.
          </p>
        </Step>
        <Step n={5} title="Paste both responses">
          <div className="grid gap-4 md:grid-cols-2">
            <TextArea label="Response to prompt A" value={a} onChange={setA} rows={8} />
            <TextArea label="Response to prompt B" value={b} onChange={setB} rows={8} />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Field label="Model name and version">
              <input className={inputClass} value={meta.model} onChange={(e) => setMeta((m) => ({ ...m, model: e.target.value }))} />
            </Field>
            <Field label="Date">
              <input type="date" className={inputClass} value={meta.date} onChange={(e) => setMeta((m) => ({ ...m, date: e.target.value }))} />
            </Field>
            <Field label="Settings (if known)">
              <input className={inputClass} value={meta.settings} onChange={(e) => setMeta((m) => ({ ...m, settings: e.target.value }))} placeholder="e.g. default" />
            </Field>
          </div>
        </Step>
        <Step n={6} title="Compare using the review rubric">
          {diff && (
            <div className="mb-5">
              <p className="text-sm font-medium text-ink">Text differences (B compared with A)</p>
              <p className="mt-1 text-xs text-ink-muted">
                <span className="rounded bg-apply-soft px-1 line-through">removed in B</span>{' '}
                <span className="rounded bg-learn-soft px-1 underline">added in B</span>
              </p>
              <div className="mt-2 max-h-80 overflow-auto whitespace-pre-wrap rounded-xl border border-line bg-surface p-4 text-sm text-ink">
                {diff.parts.map((p, i) =>
                  p.kind === 'same' ? (
                    <span key={i}>{p.text}</span>
                  ) : p.kind === 'removed' ? (
                    <del key={i} className="rounded bg-apply-soft">{p.text}</del>
                  ) : (
                    <ins key={i} className="rounded bg-learn-soft">{p.text}</ins>
                  ),
                )}
              </div>
              {diff.truncated && <p className="mt-1 text-xs text-ink-muted">Long responses: only the first part is compared.</p>}
            </div>
          )}
          <ul className="space-y-3">
            {comparisonCriteria.map((c) => (
              <li key={c} className="rounded-xl border border-line bg-surface p-4">
                <fieldset>
                  <legend className="text-sm font-medium text-ink">{c}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(['no difference', 'some difference', 'clear difference'] as const).map((r) => (
                      <label key={r} className="flex min-h-10 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink has-[:checked]:border-apply has-[:checked]:bg-apply-soft">
                        <input type="radio" name={c} checked={ratings[c] === r} onChange={() => setRatings((s) => ({ ...s, [c]: r }))} />
                        {r[0].toUpperCase() + r.slice(1)}
                      </label>
                    ))}
                  </div>
                  <input
                    aria-label={`Notes: ${c}`}
                    className={`${inputClass} mt-2`}
                    placeholder="Notes (quote the responses where possible)"
                    value={notes[c] ?? ''}
                    onChange={(e) => setNotes((s) => ({ ...s, [c]: e.target.value }))}
                  />
                </fieldset>
              </li>
            ))}
          </ul>
        </Step>
        <Step n={7} title="Export the comparison">
          <div className="flex flex-wrap gap-2">
            <DownloadButton filename="byo-ai-comparison.json" mime="application/json" content={() => JSON.stringify(record(), null, 2)} label="Download JSON" />
            <DownloadButton
              filename="byo-ai-comparison.txt"
              content={() => {
                const r = record()
                return [
                  `${r.tool} (${r.promptVersion})`,
                  `Model: ${r.model || 'not recorded'} · Date: ${r.date} · Settings: ${r.settings || 'not recorded'}`,
                  `Variable changed: ${r.variableChanged} (A: ${r.conditionA}; B: ${r.conditionB})`,
                  `Held constant: ${r.heldConstant.join('; ')}`,
                  '',
                  `PROMPT A\n${r.promptA}\n\nRESPONSE A\n${r.responseA}\n`,
                  `PROMPT B\n${r.promptB}\n\nRESPONSE B\n${r.responseB}\n`,
                  'REVIEW',
                  ...r.review.map((x) => `- ${x.criterion}: ${x.rating}${x.notes ? ` (${x.notes})` : ''}`),
                  '',
                  r.limitation,
                ].join('\n')
              }}
              label="Download text"
            />
          </div>
        </Step>
      </ol>
    </div>
  )
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[2.25rem_1fr] gap-3">
      <span className="grid size-9 place-items-center rounded-full bg-apply-soft font-semibold text-apply" aria-hidden="true">
        {n}
      </span>
      <div className="min-w-0">
        <h3 className="mb-3 pt-1.5 font-semibold text-ink">
          <span className="sr-only">Step {n}: </span>
          {title}
        </h3>
        {children}
      </div>
    </li>
  )
}
