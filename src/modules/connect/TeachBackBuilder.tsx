import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { CopyButton, DownloadButton, Field, btnSecondary, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { teachBackStarters } from '../../content/toolkit/connectTeach'

export function TeachBackBuilder() {
  const [topic, setTopic] = useState('')
  const [chosen, setChosen] = useState<string[]>(teachBackStarters.slice(0, 3))
  const [custom, setCustom] = useState('')
  const [extra, setExtra] = useState<string[]>([])
  const all = [...chosen, ...extra]
  const text = `Teach-back questions${topic ? `: ${topic}` : ''}\n\n${all.map((q, i) => `${i + 1}. ${q}`).join('\n')}\n\nAsk the patient to explain in their own words. If something is unclear, re-explain and check again.`

  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <p className="text-sm text-ink-muted">Teach-back checks your explanation, not the patient. Pick questions and add your own.</p>
      <Field label="Topic of the conversation">
        <input className={inputClass} value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. warning signs after cesarean birth" />
      </Field>
      <fieldset>
        <legend className="text-sm font-medium text-ink">Starter questions</legend>
        <div className="mt-2 space-y-1">
          {teachBackStarters.map((q) => (
            <label key={q} className="flex min-h-10 items-start gap-2 text-sm text-ink">
              <input
                type="checkbox"
                className="mt-1"
                checked={chosen.includes(q)}
                onChange={(e) => setChosen((c) => (e.target.checked ? [...c, q] : c.filter((x) => x !== q)))}
              />
              {q}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-0 flex-1">
          <Field label="Add your own question">
            <input className={inputClass} value={custom} onChange={(e) => setCustom(e.target.value)} />
          </Field>
        </div>
        <button
          type="button"
          className={btnSecondary}
          disabled={!custom.trim()}
          onClick={() => {
            setExtra((x) => [...x, custom.trim()])
            setCustom('')
          }}
        >
          Add
        </button>
      </div>
      <pre className="whitespace-pre-wrap rounded-xl border border-line bg-surface-muted p-4 text-sm text-ink">{text}</pre>
      <AiPromptPanel
        label="Create prompt for topic-specific teach-back questions"
        build={() => {
          const t = promptTemplates.find((x) => x.id === 'teach-back')!
          return buildPrompt(t, { ...defaultValues(t), topic })
        }}
      />
      <div className="flex flex-wrap gap-2">
        <CopyButton text={text} label="Copy questions" />
        <DownloadButton filename="teach-back.txt" content={text} />
        <button type="button" className={btnSecondary} onClick={() => window.print()}>
          Print
        </button>
      </div>
    </div>
  )
}
