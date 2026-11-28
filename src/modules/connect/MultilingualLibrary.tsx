import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { Field, TextArea, inputClass, PrivacyReminder } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { multilingualLibrary } from '../../content/toolkit/connectTeach'

export function MultilingualLibrary() {
  const { languages, topics, released } = multilingualLibrary
  const [language, setLanguage] = useState(languages[1])
  const [text, setText] = useState('')
  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <p className="text-sm text-ink">
        Patient education materials appear here only after clinical and language review. Priority languages: {languages.join(', ')}.
      </p>
      <p className="rounded-xl bg-warn-soft px-4 py-3 text-sm text-warn-ink">
        No translated materials have completed review yet, so none are available to download. Equity Lens does not publish
        machine translations.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(topics).map(([area, list]) => (
          <section key={area} className="rounded-xl border border-line bg-surface p-4">
            <h3 className="font-semibold text-ink">{area}</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {list.map((t) => {
                const n = released.filter((r) => r.topic === t).length
                return (
                  <li key={t} className="flex justify-between gap-2">
                    <span className="text-ink">{t}</span>
                    <span className="text-ink-muted">{n ? `${n} reviewed` : 'Awaiting review'}</span>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
      <section aria-labelledby="draft-title" className="space-y-3 rounded-(--radius-card) border border-line bg-surface shadow-soft p-4">
        <h3 id="draft-title" className="font-semibold text-ink">Need a draft now?</h3>
        <p className="text-sm text-ink-muted">
          Create a prompt for your own AI tool. It asks for a draft plus a back-translation so a qualified interpreter can check
          meaning before anything reaches a patient.
        </p>
        <PrivacyReminder />
        <Field label="Language">
          <select className={inputClass} value={language} onChange={(e) => setLanguage(e.target.value)}>
            {languages.filter((l) => l !== 'English').map((l) => <option key={l}>{l}</option>)}
          </select>
        </Field>
        <TextArea label="English text (optional)" value={text} onChange={setText} rows={4} />
        <AiPromptPanel
          label="Create translation-draft prompt"
          build={() => {
            const t = promptTemplates.find((x) => x.id === 'multilingual')!
            return buildPrompt(t, { ...defaultValues(t), language, context: 'none stated', text })
          }}
        />
      </section>
    </div>
  )
}
