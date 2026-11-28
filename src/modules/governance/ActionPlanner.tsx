import { CheckCircle2, Circle, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { z } from 'zod'
import { CopyButton, DownloadButton, btnSecondary, inputClass } from '../../components/shared/Actions'
import { actionSuggestions } from '../../content/toolkit/governance'
import { readStored, writeStored } from '../../utils/storage'

const PlanSchema = z.object({
  items: z.array(z.object({ id: z.string(), horizon: z.enum(['week', 'month', 'year']), text: z.string(), done: z.boolean() })),
})
type Plan = z.infer<typeof PlanSchema>
const horizons = [
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'This month' },
  { id: 'year', label: 'This year' },
] as const

export function ActionPlanner() {
  const [plan, setPlanState] = useState<Plan>(() => readStored('action-plan', PlanSchema, { items: [] }))
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const setPlan = (p: Plan) => {
    setPlanState(p)
    writeStored('action-plan', p)
  }
  const add = (horizon: Plan['items'][number]['horizon'], text: string) => {
    if (!text.trim()) return
    setPlan({ items: [...plan.items, { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, horizon, text: text.trim(), done: false }] })
  }
  const summary = horizons
    .map((h) => `${h.label.toUpperCase()}\n${plan.items.filter((i) => i.horizon === h.id).map((i) => `- [${i.done ? 'x' : ' '}] ${i.text}`).join('\n') || '- (none yet)'}`)
    .join('\n\n')

  return (
    <div className="space-y-5">
      <p className="text-sm text-ink-muted">
        One room. One commitment. Pick one action for each time frame. Your plan is saved only in this browser.
      </p>
      <div className="grid gap-4 lg:grid-cols-3">
        {horizons.map((h) => {
          const items = plan.items.filter((i) => i.horizon === h.id)
          return (
            <section key={h.id} aria-labelledby={`h-${h.id}`} className="flex flex-col rounded-(--radius-card) border border-line bg-surface shadow-soft p-4">
              <h3 id={`h-${h.id}`} className="font-semibold text-ink">
                {h.label}
              </h3>
              <ul className="mt-3 space-y-2">
                {items.map((i) => (
                  <li key={i.id} className="flex items-start gap-2">
                    <button
                      type="button"
                      aria-pressed={i.done}
                      aria-label={`${i.done ? 'Mark not done' : 'Mark done'}: ${i.text}`}
                      onClick={() => setPlan({ items: plan.items.map((x) => (x.id === i.id ? { ...x, done: !x.done } : x)) })}
                      className="grid size-9 shrink-0 place-items-center rounded-lg text-learn hover:bg-surface-muted"
                    >
                      {i.done ? <CheckCircle2 className="size-5" aria-hidden="true" /> : <Circle className="size-5" aria-hidden="true" />}
                    </button>
                    <span className={`flex-1 pt-1.5 text-sm ${i.done ? 'text-ink-muted line-through' : 'text-ink'}`}>{i.text}</span>
                    <button
                      type="button"
                      aria-label={`Remove: ${i.text}`}
                      onClick={() => setPlan({ items: plan.items.filter((x) => x.id !== i.id) })}
                      className="grid size-9 shrink-0 place-items-center rounded-lg text-ink-muted hover:bg-surface-muted"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {actionSuggestions[h.id]
                  .filter((s) => !items.some((i) => i.text === s))
                  .map((s) => (
                    <button key={s} type="button" onClick={() => add(h.id, s)} className="rounded-full border border-line px-3 py-1.5 text-left text-xs text-ink-muted hover:border-learn hover:text-ink">
                      + {s}
                    </button>
                  ))}
              </div>
              <form
                className="mt-auto flex gap-2 pt-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  add(h.id, drafts[h.id] ?? '')
                  setDrafts((d) => ({ ...d, [h.id]: '' }))
                }}
              >
                <input aria-label={`Add your own commitment for ${h.label.toLowerCase()}`} className={inputClass} placeholder="Your own commitment" value={drafts[h.id] ?? ''} onChange={(e) => setDrafts((d) => ({ ...d, [h.id]: e.target.value }))} />
                <button type="submit" className={btnSecondary}>
                  Add
                </button>
              </form>
            </section>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={summary} label="Copy my plan" />
        <DownloadButton filename="equity-action-plan.txt" content={summary} />
      </div>
    </div>
  )
}
