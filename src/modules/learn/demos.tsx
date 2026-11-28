import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Meter, Panel, Segmented, Slider, SourceBadge } from '../../components/shared/Controls'
import { measurementOutcome, proxyOutcome, representationOutcome } from '../../engines/simulationEngine'

const pct = (x: number) => `${Math.round(x * 100)}%`

export function RepresentationDemo() {
  const [shareB, setShareB] = useState(10)
  const r = representationOutcome(shareB / 100)
  return (
    <Panel>
      <SourceBadge kind="simulation" />
      <div className="mt-4 space-y-5">
        <Slider label="Group B share of the training data" value={shareB} min={1} max={50} format={(v) => `${v}%`} onChange={setShareB} />
        <div className="space-y-3" aria-live="polite">
          <Meter label={`Accuracy for Group A (${pct(r.shareA)} of data)`} value={r.accuracyA} display={pct(r.accuracyA)} />
          <Meter label={`Accuracy for Group B (${pct(r.shareB)} of data)`} value={r.accuracyB} display={pct(r.accuracyB)} tone="bg-apply" />
        </div>
        <p className="text-sm text-ink-muted">
          Overall accuracy can look strong because Group A dominates. The gap for Group B only shows when performance is
          reported by subgroup.
        </p>
      </div>
    </Panel>
  )
}

export function MeasurementDemo() {
  const [bias, setBias] = useState(2)
  const r = measurementOutcome({ biasB: bias, alarmThreshold: 92, trueHypoxemia: 88 })
  return (
    <Panel>
      <SourceBadge kind="simulation" />
      <div className="mt-4 space-y-5">
        <Slider
          label="Device overestimate in Group B (percentage points)"
          value={bias}
          min={0}
          max={5}
          step={0.5}
          format={(v) => `+${v}`}
          onChange={setBias}
        />
        <p className="text-sm text-ink-muted">
          Both groups have identical true oxygen levels. The alarm sounds when the reading is below 92%. A patient is truly
          low when the true level is below 88%.
        </p>
        <div className="space-y-3" aria-live="polite">
          <Meter label="Truly low readings missed, Group A" value={r.a.missRate} display={pct(r.a.missRate)} />
          <Meter label="Truly low readings missed, Group B" value={r.b.missRate} display={pct(r.b.missRate)} tone="bg-apply" />
        </div>
      </div>
    </Panel>
  )
}

export function ProxyDemo() {
  const [spending, setSpending] = useState(55)
  const [target, setTarget] = useState<'expenditure' | 'need'>('expenditure')
  const r = proxyOutcome({ need: 80, relativeSpendingB: spending / 100, target })
  return (
    <Panel>
      <SourceBadge kind="simulation" />
      <div className="mt-4 space-y-5">
        <p className="text-sm text-ink-muted">Both populations have identical clinical need (80/100) in this hypothetical model.</p>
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
            <dd className="text-xl font-semibold text-ink">{r.needDifference}</dd>
          </div>
          <div className="rounded-xl bg-surface-muted p-3">
            <dt className="text-xs text-ink-muted">Priority score difference</dt>
            <dd className="text-xl font-semibold text-ink">{r.scoreDifference}</dd>
          </div>
        </dl>
      </div>
    </Panel>
  )
}

const beforeAfter = [
  {
    id: 'question',
    label: 'Question',
    before: 'She is hardworking, quiet, and pleasant. She shows great promise.',
    after:
      'She independently managed a census of eight patients and presented concise, accurate assessments on rounds. She led the family meeting for a patient with a new cancer diagnosis.',
    note: 'Effort and personality words replaced with observed accomplishments. The facts in the revision are placeholders the evaluator must supply.',
  },
  {
    id: 'reflect',
    label: 'Reflect',
    before: 'Noncompliant patient, drug-seeking, requesting more pain medication.',
    after:
      'Patient reports pain 8/10 on current regimen and missed two doses because the pharmacy was closed. Requests reassessment of analgesia.',
    note: 'Labels replaced with observations, and a structural barrier made visible.',
  },
  {
    id: 'connect',
    label: 'Connect',
    before:
      'You may experience postoperative discomfort. Monitor the incision for erythema, drainage, or dehiscence. Contact your physician if symptoms persist.',
    after:
      'You may have some pain after surgery. Check your cut every day. Call your doctor if it gets red, leaks fluid, or starts to open, or if the pain does not go away.',
    note: 'Medical terms replaced with plain words. Any translation still needs review by a qualified person.',
  },
  {
    id: 'teach',
    label: 'Teach',
    before: 'A 28-year-old woman with a malar rash… (every case in the set shows the rash on light skin)',
    after:
      'The same case presented across a range of skin tones, with the rash described as it appears on each, and no change to the clinical facts.',
    note: 'Range in presentation, while keeping clinical facts locked and avoiding stereotyped narratives.',
  },
] as const

export function BeforeAfterDemo() {
  const [tab, setTab] = useState<(typeof beforeAfter)[number]['id']>('question')
  const item = beforeAfter.find((b) => b.id === tab)!
  return (
    <Panel>
      <SourceBadge kind="curated" />
      <div className="mt-4">
        <Segmented label="Strategy" value={tab} onChange={setTab} options={beforeAfter.map((b) => ({ value: b.id, label: b.label }))} />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-line p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Before</p>
            <p className="mt-2 text-ink">{item.before}</p>
          </div>
          <div className="rounded-xl border border-learn bg-learn-soft p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-learn">After</p>
            <p className="mt-2 text-ink">{item.after}</p>
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-muted">{item.note}</p>
      </div>
    </Panel>
  )
}

export function ActionPlanLink() {
  return (
    <Panel>
      <p className="text-ink">Write your three commitments and keep them in this browser.</p>
      <Link
        to="/apply/governance/action-plan"
        className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-learn px-4 font-semibold text-white dark:text-[#0f1a22]"
      >
        Open the Personal action planner
      </Link>
    </Panel>
  )
}

export const demos: Record<string, () => React.JSX.Element> = {
  'representation-demo': RepresentationDemo,
  'measurement-demo': MeasurementDemo,
  'proxy-demo': ProxyDemo,
  'before-after-demo': BeforeAfterDemo,
  'action-plan-link': ActionPlanLink,
}
