import { useMemo, useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { CopyButton, DownloadButton, PrivacyReminder, TextArea, btnSecondary } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { analyzeReadability, findJargon, readingLevelLabel } from '../../engines/readabilityEngine'
import { jargonDictionary } from '../../content/lexicons/jargon'

const SAMPLE =
  'You may experience postoperative discomfort. Monitor the incision for erythema, drainage, or dehiscence. Contact your physician if symptoms persist.'

export function PlainLanguageChecker() {
  const [text, setText] = useState('')
  const [draft, setDraft] = useState('')
  const r = useMemo(() => analyzeReadability(text), [text])
  const jargon = useMemo(() => findJargon(text, jargonDictionary), [text])

  const applySubstitutions = () => {
    let out = text
    for (const j of jargon) {
      const forms = [j.term, ...(jargonDictionary.find((d) => d.term === j.term)?.variants ?? [])]
      for (const f of forms) out = out.replace(new RegExp(`(?<![\\w-])${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`, 'gi'), j.plain)
    }
    setDraft(out)
  }

  const draftStats = useMemo(() => analyzeReadability(draft), [draft])

  return (
    <div className="space-y-5">
      <SourceBadge kind="rule" />
      <PrivacyReminder />
      <TextArea label="Patient-facing text (English)" value={text} onChange={setText} rows={5} />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnSecondary} onClick={() => setText(SAMPLE)}>
          Load example
        </button>
      </div>

      {r && (
        <section aria-label="Readability results" className="space-y-4">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat label="Grade level (Flesch–Kincaid)" value={r.fleschKincaidGrade} />
            <Stat label="Reading ease (0–100)" value={r.fleschReadingEase} />
            <Stat label="Words per sentence" value={r.wordsPerSentence} />
            <Stat label="Words" value={r.words} />
          </dl>
          <p className="text-sm text-ink">
            {readingLevelLabel(r.fleschKincaidGrade)}. Many health literacy guides aim for about a 5th–6th grade level. Scores
            are approximate.
          </p>
          {r.longSentences.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-ink">Long sentences (over 20 words)</h3>
              <ul className="mt-1 list-disc pl-5 text-sm text-ink-muted">
                {r.longSentences.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h3 className="text-sm font-semibold text-ink">Suggested vocabulary alternatives</h3>
            {jargon.length ? (
              <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-ink-muted">
                      <th className="py-2 pr-4 font-medium">Medical term</th>
                      <th className="py-2 font-medium">Plain-language alternative</th>
                    </tr>
                  </thead>
                  <tbody>
                    {jargon.map((j) => (
                      <tr key={j.term} className="border-b border-line">
                        <td className="py-2 pr-4 text-ink">{j.found}</td>
                        <td className="py-2 text-ink">{j.plain}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-1 text-sm text-ink-muted">No terms from the jargon dictionary found.</p>
            )}
          </div>
          {jargon.length > 0 && (
            <button type="button" className={btnSecondary} onClick={applySubstitutions}>
              Create a draft with substitutions
            </button>
          )}
          {draft && (
            <div className="space-y-2">
              <TextArea label="Draft for your review and editing" value={draft} onChange={setDraft} rows={5} />
              {draftStats && <p className="text-sm text-ink-muted">Draft grade level: {draftStats.fleschKincaidGrade}</p>}
              <div className="flex flex-wrap gap-2">
                <CopyButton text={draft} label="Copy draft" />
                <DownloadButton filename="plain-language-draft.txt" content={draft} />
              </div>
            </div>
          )}
          <AiPromptPanel
            label="Create prompt for a plain-language rewrite"
            description="Word swaps can break grammar. An AI rewrite can restructure sentences; check that every instruction is preserved."
            build={() => {
              const t = promptTemplates.find((x) => x.id === 'plain-language')!
              const flagged = jargon.map((j) => `${j.found} → ${j.plain}`).join('; ')
              return `${buildPrompt(t, { ...defaultValues(t), text })}${flagged ? `\n\nTerms flagged by a jargon check: ${flagged}` : ''}`
            }}
          />
          <p className="text-xs text-ink-muted">
            Vocabulary substitutions require review in context to preserve clinical meaning and grammar.
          </p>
        </section>
      )}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-surface-muted p-3">
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="text-xl font-semibold tabular-nums text-ink">{value}</dd>
    </div>
  )
}
