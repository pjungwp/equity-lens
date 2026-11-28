import { useState } from 'react'
import { Field, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'

type Counts = { tp: number; fp: number; fn: number; tn: number }
const ratio = (a: number, b: number) => (b > 0 ? a / b : null)
export function metrics(c: Counts) {
  return {
    sensitivity: ratio(c.tp, c.tp + c.fn),
    specificity: ratio(c.tn, c.tn + c.fp),
    ppv: ratio(c.tp, c.tp + c.fp),
    flagged: ratio(c.tp + c.fp, c.tp + c.fp + c.fn + c.tn),
  }
}
const fmt = (x: number | null) => (x === null ? '—' : `${(x * 100).toFixed(1)}%`)

const rows: { key: keyof ReturnType<typeof metrics>; label: string; meaning: string }[] = [
  { key: 'sensitivity', label: 'Sensitivity', meaning: 'Of patients who truly have the condition, how many the tool catches. Low sensitivity in one group means missed patients in that group.' },
  { key: 'specificity', label: 'Specificity', meaning: 'Of patients without the condition, how many the tool correctly clears.' },
  { key: 'ppv', label: 'Positive predictive value', meaning: 'Of patients the tool flags, how many truly have the condition.' },
  { key: 'flagged', label: 'Share flagged', meaning: 'How often the tool flags patients in each group.' },
]

export function SubgroupGuide() {
  const [a, setA] = useState<Counts>({ tp: 80, fp: 20, fn: 20, tn: 380 })
  const [b, setB] = useState<Counts>({ tp: 30, fp: 10, fn: 30, tn: 130 })
  const ma = metrics(a)
  const mb = metrics(b)

  const inputs = (label: string, c: Counts, set: (c: Counts) => void) => (
    <fieldset className="rounded-(--radius-card) border border-line bg-surface shadow-soft p-4">
      <legend className="px-1 font-semibold text-ink">{label}</legend>
      <div className="grid grid-cols-2 gap-3">
        {(
          [
            ['tp', 'True positives'],
            ['fp', 'False positives'],
            ['fn', 'False negatives'],
            ['tn', 'True negatives'],
          ] as const
        ).map(([k, l]) => (
          <Field key={k} label={l}>
            <input type="number" min={0} inputMode="numeric" className={inputClass} value={c[k]} onChange={(e) => set({ ...c, [k]: Math.max(0, Number(e.target.value) || 0) })} />
          </Field>
        ))}
      </div>
    </fieldset>
  )

  return (
    <div className="space-y-5">
      <SourceBadge kind="rule" />
      <p className="text-sm text-ink">
        Overall accuracy can hide poor performance for a subgroup. Ask vendors for these counts (or the resulting measures) for
        each group, then compare them here. The example numbers are invented.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {inputs('Subgroup 1', a, setA)}
        {inputs('Subgroup 2', b, setB)}
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
        <table className="w-full min-w-[30rem] text-left text-sm" aria-live="polite">
          <thead>
            <tr className="border-b border-line text-ink-muted">
              <th className="py-2 pr-3 font-medium">Measure</th>
              <th className="py-2 pr-3 font-medium">Subgroup 1</th>
              <th className="py-2 pr-3 font-medium">Subgroup 2</th>
              <th className="py-2 font-medium">Difference</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const x = ma[r.key]
              const y = mb[r.key]
              return (
                <tr key={r.key} className="border-b border-line align-top">
                  <th scope="row" className="py-2 pr-3 font-medium text-ink">
                    {r.label}
                    <span className="mt-0.5 block text-xs font-normal text-ink-muted">{r.meaning}</span>
                  </th>
                  <td className="py-2 pr-3 tabular-nums text-ink">{fmt(x)}</td>
                  <td className="py-2 pr-3 tabular-nums text-ink">{fmt(y)}</td>
                  <td className="py-2 tabular-nums text-ink">{x === null || y === null ? '—' : `${((x - y) * 100).toFixed(1)} points`}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-muted">
        Small subgroups give unstable estimates; ask for sample sizes and confidence intervals. Which difference matters most
        depends on the clinical use: for a screening tool, missed patients (sensitivity) are often the key concern.
      </p>
    </div>
  )
}
