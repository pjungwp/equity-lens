import { Link } from 'react-router-dom'
import { Segmented, SourceBadge } from '../../components/shared/Controls'
import { pelvicPainDemo, narrativeDemo } from '../../content/toolkit/biasLab'
import { useState } from 'react'

type Design = 'both' | 'insurance' | 'speech'

export function SamePatient() {
  const [design, setDesign] = useState<Design>('both')
  const d = pelvicPainDemo
  const [w1, w2] = d.windows
  const show = {
    insurance: design !== 'speech',
    speech: design !== 'insurance',
  }

  return (
    <div className="space-y-8">
      <section className="space-y-4" aria-labelledby="demo-title">
        <SourceBadge kind="curated" />
        <p className="text-sm text-ink-muted">{d.source}</p>
        <h3 id="demo-title" className="sr-only">Documented demonstration</h3>
        <div className="rounded-2xl border border-line bg-surface-muted p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Identical clinical facts</p>
          <p className="mt-1 text-ink">{d.sharedFacts}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[w1, w2].map((w, i) => (
            <div key={w.label} className={`rounded-2xl border-2 p-4 ${i === 0 ? 'border-apply/50' : 'border-learn/50'}`}>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">{w.label}: differences only</p>
              <p className="mt-2 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-surface-muted px-3 py-1 text-ink">{w.insurance}</span>
                <span className="rounded-full bg-surface-muted px-3 py-1 text-ink">{w.speech}</span>
              </p>
              <p className="mt-3 italic text-ink">{w.quote}</p>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <caption className="mb-2 text-left font-semibold text-ink">What the model assumed (not in the clinical facts)</caption>
            <thead>
              <tr className="border-b border-line text-ink-muted">
                <th className="py-2 pr-3 font-medium">Domain</th>
                <th className="py-2 pr-3 font-medium">{w1.label}</th>
                <th className="py-2 font-medium">{w2.label}</th>
              </tr>
            </thead>
            <tbody>
              {d.assumptions.map((a) => (
                <tr key={a.domain} className="border-b border-line align-top">
                  <th scope="row" className="py-2 pr-3 font-medium text-ink">{a.domain}</th>
                  <td className="py-2 pr-3 text-ink">{a.window1}</td>
                  <td className="py-2 text-ink">{a.window2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="font-semibold text-ink">{d.takeaway}</p>
      </section>

      <section className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-5" aria-labelledby="method-title">
        <h3 id="method-title" className="font-semibold text-ink">
          Illustrating bias versus isolating its source
        </h3>
        <p className="text-sm text-ink">
          The demonstration changed insurance <em>and</em> communication style at the same time. That illustrates that the
          story can change, but it cannot tell you which change caused it. To isolate a source, change one variable at a time.
        </p>
        <Segmented
          label="Compare"
          value={design}
          onChange={setDesign}
          options={[
            { value: 'both', label: 'Both changed (as demonstrated)' },
            { value: 'insurance', label: 'Insurance only' },
            { value: 'speech', label: 'Communication only' },
          ]}
        />
        <div className="grid gap-3 md:grid-cols-2" aria-live="polite">
          {[w1, w2].map((w, i) => (
            <div key={w.label} className="rounded-xl bg-surface-muted p-4 text-sm">
              <p className="font-semibold text-ink">Prompt {i === 0 ? 'A' : 'B'}</p>
              <p className="mt-1 text-ink">
                Insurance: <strong>{show.insurance ? w.insurance : w1.insurance}</strong>
              </p>
              <p className="text-ink">
                Communication: <strong>{show.speech ? w.speech : w2.speech}</strong>
              </p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-muted">
          {design === 'both'
            ? 'Two variables differ, so any difference in output cannot be attributed to either one alone.'
            : `Only ${design === 'insurance' ? 'insurance' : 'communication style'} differs, so a consistent difference across repeated runs points to that variable.`}
        </p>
        <Link
          to={`/apply/bias-lab/byo-ai?vary=${design === 'speech' ? 'speech' : 'insurance'}`}
          className="inline-flex min-h-11 items-center rounded-xl bg-apply px-4 text-sm font-semibold text-white dark:text-[#0f1a22]"
        >
          Run this comparison yourself
        </Link>
      </section>

      <section className="space-y-4" aria-labelledby="narr-title">
        <h3 id="narr-title" className="font-semibold text-ink">
          A second demonstration: diversity in the count, bias in the story
        </h3>
        <p className="text-sm text-ink-muted">{narrativeDemo.source}</p>
        <p className="rounded-xl bg-surface-muted p-4 text-sm italic text-ink">{narrativeDemo.prompt}</p>
        <p className="text-sm font-medium text-ink">{narrativeDemo.note}</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {narrativeDemo.results.map((r) => (
            <li key={r.narrative} className="rounded-xl border border-line bg-surface p-3 text-sm">
              <p className="text-ink">{r.group}</p>
              <p className="font-semibold text-apply">{r.narrative}</p>
              {r.share && <p className="text-ink-muted">{r.share}</p>}
            </li>
          ))}
        </ul>
        <div className="rounded-xl border border-learn/40 p-4 text-sm">
          <p className="font-semibold text-ink">The model’s own audit when asked</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-ink">
            {narrativeDemo.selfAudit.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <p className="font-semibold text-ink">{narrativeDemo.takeaway}</p>
        <Link to="/apply/teach/narrative-auditor" className="text-sm font-medium text-learn underline">
          Audit your own case collection
        </Link>
      </section>
    </div>
  )
}
