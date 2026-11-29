import { useMemo, useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { CopyButton, DownloadButton, PrivacyReminder, TextArea, btnSecondary } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { groupByCategory, scanText, segment, type LexiconMatch } from '../../engines/lexiconEngine'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { languageLexicon, LEXICON_VERSION } from '../../content/lexicons/language'
import { promptTemplates } from '../../content/prompts/templates'

const SAMPLE = 'She is hardworking, quiet, and pleasant. She shows great promise.'
const EVAL_SAMPLE =
  'Despite being quiet on rounds, he is a diligent and pleasant resident who works hard. He has great potential and was surprisingly strong on his surgical rotation.'

const competencies = [
  'Patient care',
  'Medical knowledge',
  'Practice-based learning and improvement',
  'Interpersonal and communication skills',
  'Professionalism',
  'Systems-based practice',
]

export function LanguageAuditor({ mode = 'general' }: { mode?: 'general' | 'evaluation' }) {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState<string | null>(null)
  const [revised, setRevised] = useState('')
  const [evidence, setEvidence] = useState<Record<string, boolean>>({})

  const matches = useMemo(() => scanText(text, languageLexicon), [text])
  const groups = useMemo(() => groupByCategory(matches), [matches])
  const shown = filter ? matches.filter((m) => m.entry.category === filter) : matches
  const auditTemplate = promptTemplates.find((t) => t.id === 'evaluation-audit')!
  const auditPrompt = () => {
    const base = buildPrompt(auditTemplate, { ...defaultValues(auditTemplate), docType: mode === 'evaluation' ? 'narrative evaluation' : 'recommendation letter', text })
    return matches.length
      ? `${base}\n\nA rule-based scan flagged these words for review (not proof of bias): ${[...new Set(matches.map((m) => m.text))].join(', ')}.`
      : base
  }

  const report = () =>
    [
      `Equity Lens language review (lexicon v${LEXICON_VERSION}). Rule-based review points, not proof of bias.`,
      '',
      'ORIGINAL',
      text,
      '',
      'REVIEW POINTS',
      ...matches.map((m) => `- "${m.text}" (${m.entry.category}): ${m.entry.explanation} Suggestion: ${m.entry.alternativeSuggestions[0] ?? ''}`),
      ...(mode === 'evaluation'
        ? ['', 'COMPETENCIES WITH OBSERVABLE EVIDENCE', ...competencies.map((c) => `- [${evidence[c] ? 'x' : ' '}] ${c}`)]
        : []),
      '',
      'REVISED',
      revised || '(not revised)',
    ].join('\n')

  return (
    <div className="@container space-y-4">
      <div className="grid gap-5 @min-[760px]:grid-cols-2 @min-[760px]:items-start">
      <div className="space-y-4">
      <SourceBadge kind="rule" />
      <PrivacyReminder />
      <TextArea
        label={mode === 'evaluation' ? 'Narrative evaluation or MSPE comment' : 'Text to review'}
        value={text}
        onChange={setText}
        rows={6}
        placeholder="Paste or type de-identified text"
      />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnSecondary} onClick={() => setText(mode === 'evaluation' ? EVAL_SAMPLE : SAMPLE)}>
          Load example
        </button>
        {text && (
          <button type="button" className={btnSecondary} onClick={() => { setText(''); setRevised('') }}>
            Clear
          </button>
        )}
      </div>
      </div>

      <div className="min-w-0 space-y-4">
      {!text && <p className="rounded-(--radius-card) border border-dashed border-line p-6 text-center text-sm text-ink-muted">Review points appear here.</p>}
      {text && (
        <section aria-labelledby="findings-title" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 id="findings-title" className="font-semibold text-ink">
              Potential review points: {matches.length}
            </h3>
          </div>
          <p className="rounded-xl border border-line bg-surface p-4 leading-relaxed text-ink" aria-label="Text with review points highlighted">
            {segment(text, matches).map((s, i) =>
              s.match ? (
                <mark key={i} className="rounded bg-apply-soft px-0.5 text-ink underline decoration-apply decoration-2 underline-offset-2">
                  {s.text}
                </mark>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </p>

          {groups.size > 1 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              <button type="button" aria-pressed={!filter} onClick={() => setFilter(null)} className={chip(!filter)}>
                All ({matches.length})
              </button>
              {[...groups.entries()].map(([cat, ms]) => (
                <button key={cat} type="button" aria-pressed={filter === cat} onClick={() => setFilter(cat)} className={chip(filter === cat)}>
                  {cat} ({ms.length})
                </button>
              ))}
            </div>
          )}

          <ul className="space-y-3">
            {shown.map((m, i) => (
              <Finding key={`${m.start}-${i}`} m={m} />
            ))}
          </ul>
          {matches.length === 0 && (
            <p className="text-sm text-ink-muted">
              No terms from the lexicon were found. That does not mean the text is free of bias; contextual review is still
              needed.
            </p>
          )}

          {mode === 'evaluation' && (
            <fieldset className="rounded-xl border border-line p-4">
              <legend className="px-1 text-sm font-semibold text-ink">Evidence request: which competencies are backed by an observed example?</legend>
              <div className="mt-2 grid gap-1 sm:grid-cols-2">
                {competencies.map((c) => (
                  <label key={c} className="flex min-h-11 items-center gap-2 text-sm text-ink">
                    <input type="checkbox" checked={!!evidence[c]} onChange={(e) => setEvidence((s) => ({ ...s, [c]: e.target.checked }))} />
                    {c}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-muted">
                For each unticked competency, add a specific observation (what the learner did, when, and with what result) or
                leave it out.
              </p>
            </fieldset>
          )}

          <TextArea
            label="Your revised text"
            hint="Revise using the suggestions above. Add only facts you can document."
            value={revised}
            onChange={setRevised}
            rows={5}
          />
          <div className="flex flex-wrap gap-2">
            <CopyButton text={revised} label="Copy revised text" />
            <DownloadButton filename="language-review.txt" content={report} label="Download review" />
          </div>
          <AiPromptPanel
            description="Rules catch individual words. An AI model can review context and suggest full rewrites, which you then check."
            build={auditPrompt}
          />
        </section>
      )}
      </div>
      </div>
      <p className="text-xs text-ink-muted">
        Flagged terms are not proof of bias. Contextual human review remains necessary. No score is calculated, because
        counting words does not establish that a text is biased.
      </p>
    </div>
  )
}

const chip = (on: boolean) =>
  `min-h-10 rounded-full border px-3 text-sm ${on ? 'border-apply bg-apply-soft text-ink' : 'border-line text-ink-muted hover:text-ink'}`

function Finding({ m }: { m: LexiconMatch }) {
  return (
    <li className="rounded-xl border border-line bg-surface p-4">
      <p className="font-semibold text-ink">“{m.text}”</p>
      <p className="text-xs font-medium uppercase tracking-wider text-apply">{m.entry.category}</p>
      <p className="mt-2 text-sm text-ink">{m.entry.explanation}</p>
      {m.entry.alternativeSuggestions.length > 0 && (
        <p className="mt-2 text-sm text-ink">
          <span className="font-medium">Try instead: </span>
          {m.entry.alternativeSuggestions.join(' ')}
        </p>
      )}
      {[...m.warnings, ...m.entry.contextualConsiderations].map((w) => (
        <p key={w} className="mt-1 text-xs text-ink-muted">
          Context: {w}
        </p>
      ))}
    </li>
  )
}
