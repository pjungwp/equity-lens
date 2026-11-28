import { useId, type ReactNode } from 'react'

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  format = (v: number) => String(v),
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  format?: (v: number) => string
  onChange: (v: number) => void
}) {
  const id = useId()
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        <output htmlFor={id} className="text-sm font-semibold tabular-nums text-ink">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-11 w-full accent-[var(--el-learn)]"
      />
    </div>
  )
}

export function Meter({
  label,
  value,
  max = 1,
  display,
  tone = 'bg-learn',
}: {
  label: string
  value: number
  max?: number
  display: string
  tone?: string
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-ink">{label}</span>
        <span className="font-semibold tabular-nums text-ink">{display}</span>
      </div>
      <div className="mt-1.5 h-3 rounded-full bg-surface-muted" aria-hidden="true">
        <div className={`h-3 rounded-full ${tone}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-ink">{label}</legend>
      <div className="mt-2 inline-flex flex-wrap rounded-xl border border-line p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`min-h-10 rounded-lg px-4 text-sm font-medium ${value === o.value ? 'bg-learn text-on-accent' : 'text-ink-muted hover:text-ink'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function SourceBadge({ kind }: { kind: 'rule' | 'curated' | 'simulation' | 'external' }) {
  const text = {
    rule: 'Deterministic rules, processed in your browser',
    curated: 'Curated educational example',
    simulation: 'Illustrative simulation, not clinical data',
    external: 'Output from an external AI model you ran',
  }[kind]
  return (
    <p className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1 text-xs font-medium text-ink-muted">
      <span className="size-1.5 rounded-full bg-learn" aria-hidden="true" />
      {text}
    </p>
  )
}

export function Panel({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="rounded-(--radius-card) border border-line bg-surface shadow-soft p-4 sm:p-5">
      {title && <h3 className="mb-3 font-semibold text-ink">{title}</h3>}
      {children}
    </div>
  )
}
