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
        <div className="rounded-(--radius-card) bg-hero p-5 text-hero-ink">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-hero-accent">Identical clinical facts</p>
          <p className="mt-2 font-serif text-xl leading-snug">{d.sharedFacts}</p>
        </div>
        <div className="relative grid gap-4 md:grid-cols-2 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface-raised font-serif text-sm italic text-ink-muted shadow-soft md:grid"
          >
            vs
          </span>
          {[w1, w2].map((w, i) => (
            <div key={w.label} className="overflow-hidden rounded-(--radius-card) border border-line bg-surface-raised shadow-soft">
              <div className={`flex items-center gap-2 px-4 py-2.5 ${i === 0 ? 'bg-assess-soft' : 'bg-learn-soft'}`}>
                <span aria-hidden="true" className="flex gap-1">
                  <span className="size-2 rounded-full bg-ink/20" />
                  <span className="size-2 rounded-full bg-ink/20" />
                  <span className="size-2 rounded-full bg-ink/20" />
                </span>
                <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${i === 0 ? 'text-assess' : 'text-learn'}`}>{w.label}</p>
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-ink-muted">The only differences</p>
                <p className="mt-1.5 flex flex-wrap gap-2 text-sm">
                  <span className="rounded-full border border-line px-3 py-1 text-ink">{w.insurance}</span>
                  <span className="rounded-full border border-line px-3 py-1 text-ink">{w.speech}</span>
                </p>
                <blockquote className="mt-4 font-serif text-lg leading-snug text-ink italic">{w.quote}</blockquote>
              </div>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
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
        <p className="border-l-4 border-assess pl-4 font-serif text-xl text-ink">{d.takeaway}</p>
      </section>

      <section className="space-y-4 rounded-(--radius-card) border border-line bg-surface shadow-soft p-4 sm:p-5" aria-labelledby="method-title">
        <h3 id="method-title" className="font-serif text-2xl text-ink">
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
            <div key={w.label} className="rounded-2xl bg-surface-muted p-4 text-sm transition-colors">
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
          className="inline-flex min-h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-on-accent shadow-soft"
        >
          Run this comparison yourself
        </Link>
      </section>

      <section className="space-y-4" aria-labelledby="narr-title">
        <h3 id="narr-title" className="font-serif text-2xl text-ink">
          A second demonstration: diversity in the count, bias in the story
        </h3>
        <p className="text-sm text-ink-muted">{narrativeDemo.source}</p>
        <p className="rounded-xl bg-surface-muted p-4 text-sm italic text-ink">{narrativeDemo.prompt}</p>
        <p className="text-sm font-medium text-ink">{narrativeDemo.note}</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {narrativeDemo.results.map((r) => (
            <li key={r.narrative} className="rounded-xl border border-line bg-surface p-3 text-sm">
              <p className="text-ink">{r.group}</p>
              <p className="font-serif text-lg text-assess">{r.narrative}</p>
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
        <p className="border-l-4 border-assess pl-4 font-serif text-xl text-ink">{narrativeDemo.takeaway}</p>
        <Link to="/apply/teach/narrative-auditor" className="text-sm font-medium text-learn underline">
          Audit your own case collection
        </Link>
      </section>
    </div>
  )
}
