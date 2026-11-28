import { useState } from 'react'
import { Meter, Panel, Segmented, Slider, SourceBadge } from '../../components/shared/Controls'
import { measurementOutcome, proxyOutcome, representationOutcome } from '../../engines/simulationEngine'

const pct = (x: number) => `${Math.round(x * 100)}%`

export function RepresentationSimulator() {
  const [shareB, setShareB] = useState(10)
  const r = representationOutcome(shareB / 100)
  const overall = r.shareA * r.accuracyA + r.shareB * r.accuracyB
  return (
    <div className="space-y-4">
      <SourceBadge kind="simulation" />
      <p className="text-sm text-ink-muted">
        A model learns each group from that group’s share of the training data. In this illustrative model, accuracy rises with
        representation and levels off. The patients the model serves are assumed to match the training mix.
      </p>
      <Panel>
        <Slider label="Group B share of training data" value={shareB} min={1} max={50} format={(v) => `${v}%`} onChange={setShareB} />
        <div className="mt-5 space-y-3" aria-live="polite">
          <Meter label="Overall reported accuracy" value={overall} display={pct(overall)} tone="bg-ink-muted" />
          <Meter label="Group A accuracy" value={r.accuracyA} display={pct(r.accuracyA)} />
          <Meter label="Group B accuracy" value={r.accuracyB} display={pct(r.accuracyB)} tone="bg-apply" />
        </div>
        <p className="mt-4 text-sm text-ink">
          Gap between groups: <strong>{Math.round((r.accuracyA - r.accuracyB) * 100)} percentage points</strong>, while the
          overall figure stays at {pct(overall)}.
        </p>
      </Panel>
      <p className="text-xs text-ink-muted">Illustrative model, not fitted to any real dataset.</p>
    </div>
  )
}

export function ProxySimulator() {
  const [need, setNeed] = useState(80)
  const [spending, setSpending] = useState(55)
  const [target, setTarget] = useState<'expenditure' | 'need'>('expenditure')
  const r = proxyOutcome({ need, relativeSpendingB: spending / 100, target })
  return (
    <div className="space-y-4">
      <SourceBadge kind="simulation" />
      <p className="text-sm text-ink-muted">
        Both populations have identical clinical need. Population B uses less care because of unequal access. Choose what
        the algorithm optimizes.
      </p>
      <Panel>
        <div className="space-y-5">
          <Slider label="Clinical need (both populations)" value={need} min={10} max={100} format={(v) => `${v}/100`} onChange={setNeed} />
          <Slider label="Relative healthcare spending of Population B" value={spending} min={20} max={100} format={(v) => `${v}%`} onChange={setSpending} />
          <Segmented
            label="Which variable does the algorithm prioritize?"
            value={target}
            onChange={setTarget}
            options={[
              { value: 'expenditure', label: 'Expenditure' },
              { value: 'need', label: 'Clinical need' },
            ]}
          />
          <div className="space-y-3" aria-live="polite">
            <Meter label="Population A priority score" value={r.scoreA} max={100} display={`${r.scoreA}/100`} />
            <Meter label="Population B priority score" value={r.scoreB} max={100} display={`${r.scoreB}/100`} tone="bg-apply" />
          </div>
          <dl className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-surface-muted p-3">
              <dt className="text-xs text-ink-muted">Clinical need difference</dt>
              <dd className="text-2xl font-semibold text-ink">{r.needDifference}</dd>
            </div>
            <div className="rounded-xl bg-surface-muted p-3">
              <dt className="text-xs text-ink-muted">Priority score difference</dt>
              <dd className="text-2xl font-semibold text-ink">{r.scoreDifference}</dd>
            </div>
          </dl>
        </div>
      </Panel>
      <p className="text-xs text-ink-muted">
        Illustrative mathematical model inspired by the healthcare expenditure proxy example (Obermeyer et al., 2019). These
        are not published clinical results.
      </p>
    </div>
  )
}

export function MeasurementSimulator() {
  const [bias, setBias] = useState(2)
  const [threshold, setThreshold] = useState(92)
  const r = measurementOutcome({ biasB: bias, alarmThreshold: threshold, trueHypoxemia: 88 })
  return (
    <div className="space-y-4">
      <SourceBadge kind="simulation" />
      <p className="text-sm text-ink-muted">
        Two groups have the same true oxygen levels and the same random device noise. In Group B the device reads high by a
        fixed amount. A patient is truly low below 88%; the alarm sounds when the reading is below the threshold.
      </p>
      <Panel>
        <div className="space-y-5">
          <Slider label="Device overestimate in Group B" value={bias} min={0} max={5} step={0.5} format={(v) => `+${v} points`} onChange={setBias} />
          <Slider label="Alarm threshold (reading)" value={threshold} min={88} max={94} format={(v) => `${v}%`} onChange={setThreshold} />
          <div className="space-y-3" aria-live="polite">
            <Meter label="Truly low patients missed, Group A" value={r.a.missRate} display={`${r.a.missed} of ${r.a.trulyLow} (${pct(r.a.missRate)})`} />
            <Meter label="Truly low patients missed, Group B" value={r.b.missRate} display={`${r.b.missed} of ${r.b.trulyLow} (${pct(r.b.missRate)})`} tone="bg-apply" />
          </div>
          <p className="text-sm text-ink">
            A model trained on these readings would learn Group B’s overestimate as if it were the truth.
          </p>
        </div>
      </Panel>
      <p className="text-xs text-ink-muted">
        Illustrative simulation with invented numbers, inspired by documented pulse oximetry bias (Sjoding et al., 2020). Not
        clinical data.
      </p>
    </div>
  )
}
