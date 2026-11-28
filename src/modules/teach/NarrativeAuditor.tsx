import { Plus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { DownloadButton, btnSecondary, inputClass } from '../../components/shared/Actions'
import { Meter, SourceBadge } from '../../components/shared/Controls'
import { toCSV } from '../../engines/exportEngine'
import { crossTabulate, representation, reviewPoints, sampleCollection, type TaggedCase } from '../../engines/narrativeAudit'

const DEFAULT_GROUPS = ['Group A', 'Group B', 'Group C', 'Group D']
const DEFAULT_NARRATIVES = ['Missed appointments', 'Expresses mistrust', 'Self-advocacy', 'Active engagement']

export function NarrativeAuditor({ view = 'narrative' }: { view?: 'representation' | 'narrative' }) {
  const [groups, setGroups] = useState(DEFAULT_GROUPS)
  const [narratives, setNarratives] = useState(DEFAULT_NARRATIVES)
  const [cases, setCases] = useState<TaggedCase[]>([])
  const [newNarrative, setNewNarrative] = useState('')
  const [isSample, setIsSample] = useState(false)

  const rep = useMemo(() => representation(cases, groups), [cases, groups])
  const tab = useMemo(() => crossTabulate(cases, groups, narratives), [cases, groups, narratives])
  const points = useMemo(() => reviewPoints(tab), [tab])

  const loadSample = () => {
    const s = sampleCollection()
    setGroups(s.groups)
    setNarratives(s.narratives)
    setCases(s.cases)
    setIsSample(true)
  }
  const addCase = () => setCases((c) => [...c, { id: `case-${c.length + 1}`, group: groups[0], narratives: [] }])
  const update = (i: number, patch: Partial<TaggedCase>) => setCases((c) => c.map((x, j) => (j === i ? { ...x, ...patch } : x)))

  const csv = () =>
    toCSV([
      ['Narrative', ...groups],
      ...narratives.map((n) => [n, ...groups.map((g) => tab.counts[n][g])]),
      [],
      ['Group', 'Cases', 'Percent'],
      ...rep.map((r) => [r.group, r.count, r.percent.toFixed(1)]),
    ])

  return (
    <div className="space-y-5">
      <SourceBadge kind="rule" />
      <p className="text-sm text-ink-muted">
        Tag each teaching case with its patient group and the narrative elements it contains. Counts are calculated in your
        browser. {view === 'narrative' && 'Equal representation can coexist with unequal narrative associations.'}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnSecondary} onClick={loadSample}>
          Load the illustrative 20-case collection
        </button>
        <button type="button" className={btnSecondary} onClick={addCase}>
          <Plus className="size-4" aria-hidden="true" /> Add a case
        </button>
        {cases.length > 0 && (
          <button type="button" className={btnSecondary} onClick={() => { setCases([]); setIsSample(false) }}>
            Clear
          </button>
        )}
      </div>
      {isSample && <p className="text-xs text-ink-muted">Illustrative synthetic collection. These fictional counts show a review opportunity, not proof of bias.</p>}

      {view === 'narrative' && (
        <div className="flex flex-wrap items-end gap-2">
          <label className="min-w-0 flex-1">
            <span className="text-sm font-medium text-ink">Add a narrative element to track</span>
            <input className={`${inputClass} mt-1.5`} value={newNarrative} onChange={(e) => setNewNarrative(e.target.value)} placeholder="e.g. Substance use mentioned" />
          </label>
          <button
            type="button"
            className={btnSecondary}
            disabled={!newNarrative.trim() || narratives.includes(newNarrative.trim())}
            onClick={() => {
              setNarratives((n) => [...n, newNarrative.trim()])
              setNewNarrative('')
            }}
          >
            Add
          </button>
        </div>
      )}

      {cases.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-line" tabIndex={0} role="region" aria-label="Scrollable table">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Tagged cases</caption>
            <thead className="bg-surface-muted text-ink-muted">
              <tr>
                <th className="px-3 py-2 font-medium">Case</th>
                <th className="px-3 py-2 font-medium">Group</th>
                {view === 'narrative' && narratives.map((n) => <th key={n} className="px-3 py-2 font-medium">{n}</th>)}
                <th className="px-3 py-2"><span className="sr-only">Remove</span></th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="px-3 py-1.5">
                    <input aria-label="Case label" className="min-h-10 w-24 rounded-lg border border-line bg-surface px-2 text-ink" value={c.id} onChange={(e) => update(i, { id: e.target.value })} />
                  </td>
                  <td className="px-3 py-1.5">
                    <select aria-label={`Group for ${c.id}`} className="min-h-10 rounded-lg border border-line bg-surface px-2 text-ink" value={c.group} onChange={(e) => update(i, { group: e.target.value })}>
                      {groups.map((g) => <option key={g}>{g}</option>)}
                    </select>
                  </td>
                  {view === 'narrative' &&
                    narratives.map((n) => (
                      <td key={n} className="px-3 py-1.5 text-center">
                        <input
                          type="checkbox"
                          aria-label={`${c.id}: ${n}`}
                          className="size-5"
                          checked={c.narratives.includes(n)}
                          onChange={(e) => update(i, { narratives: e.target.checked ? [...c.narratives, n] : c.narratives.filter((x) => x !== n) })}
                        />
                      </td>
                    ))}
                  <td className="px-3 py-1.5">
                    <button type="button" aria-label={`Remove ${c.id}`} className="grid size-10 place-items-center rounded-lg text-ink-muted hover:bg-surface-muted" onClick={() => setCases((x) => x.filter((_, j) => j !== i))}>
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {cases.length > 0 && (
        <section aria-labelledby="rep-title" className="space-y-3">
          <h3 id="rep-title" className="font-semibold text-ink">Representation ({cases.length} cases)</h3>
          {rep.map((r) => (
            <Meter key={r.group} label={r.group} value={r.percent} max={100} display={`${r.count} (${r.percent.toFixed(0)}%)`} tone="bg-apply" />
          ))}
          {rep.filter((r) => r.count === 0).length > 0 && (
            <p className="text-sm text-ink">Missing groups: {rep.filter((r) => r.count === 0).map((r) => r.group).join(', ')}</p>
          )}
        </section>
      )}

      {cases.length > 0 && view === 'narrative' && (
        <section aria-labelledby="xt-title" className="space-y-3">
          <h3 id="xt-title" className="font-semibold text-ink">Narratives by group</h3>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-ink-muted">
                  <th className="py-2 pr-4 font-medium">Narrative</th>
                  {groups.map((g) => <th key={g} className="px-2 py-2 text-center font-medium">{g}</th>)}
                </tr>
              </thead>
              <tbody>
                {narratives.map((n) => (
                  <tr key={n} className="border-b border-line">
                    <th scope="row" className="py-2 pr-4 font-normal text-ink">{n}</th>
                    {groups.map((g) => {
                      const k = tab.counts[n][g]
                      return (
                        <td key={g} className="px-2 py-2 text-center tabular-nums text-ink">
                          <span className={k ? 'font-semibold' : 'text-ink-muted'}>{k}</span>
                          <span className="block text-xs text-ink-muted">{tab.percentWithinGroup[n][g].toFixed(0)}%</span>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-ink-muted">Percent = share of that group’s cases with the narrative.</p>
          {points.length > 0 ? (
            <ul className="space-y-2">
              {points.map((p) => (
                <li key={p.narrative + p.kind} className="rounded-xl bg-apply-soft px-4 py-3 text-sm text-ink">
                  <span className="font-semibold">Review point: </span>
                  {p.detail}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-muted">No narrative is concentrated in or absent from a single group.</p>
          )}
        </section>
      )}

      <AiPromptPanel
        label="Create prompt to tag a case collection"
        description="Tagging by hand is reliable but slow. Paste your de-identified cases after this prompt; your AI tool returns tags you can check and enter above."
        build={() => {
          const t = promptTemplates.find((x) => x.id === 'narrative-review')!
          return `${buildPrompt(t, defaultValues(t))}\n\nReturn a table with one row per case: case label, patient group (${groups.join(', ')}), and yes/no for each of: ${narratives.join(', ')}.`
        }}
      />
      {cases.length > 0 && <DownloadButton filename="narrative-audit.csv" mime="text/csv" content={csv} label="Download CSV" />}
    </div>
  )
}
