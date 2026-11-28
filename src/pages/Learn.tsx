import { Card } from '../components/cards/Card'
import { InDevelopment } from '../components/shared/Notice'
import { PageHeader } from '../components/shared/PageHeader'
import { modules } from '../content'

export default function Learn() {
  return (
    <>
      <PageHeader eyebrow="Stage 01" title="Learn">
        Five short, evidence-linked mini-lectures adapted from the NMA presentation “AI and Systemic Bias: From Bias
        Amplifier to Equity Tool.”
      </PageHeader>
      <div className="space-y-4">
        <InDevelopment phase={2}>The lecture screens are being written. Here is the curriculum they will cover.</InDevelopment>
        <ol className="grid gap-4 lg:grid-cols-2">
          {modules.map((m) => (
            <li key={m.id}>
              <Card className="h-full">
                <p className="text-xs font-semibold uppercase tracking-wider text-learn">Module {m.number}</p>
                <h2 className="mt-1 text-lg font-semibold text-ink">{m.title}</h2>
                <p className="mt-2 text-sm text-ink-muted">{m.objective}</p>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Topics">
                  {m.topics.map((t) => (
                    <li key={t} className="rounded-full bg-learn-soft px-3 py-1 text-xs font-medium text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
                {m.keyMessage && <p className="mt-4 border-l-2 border-learn pl-3 text-sm text-ink">{m.keyMessage}</p>}
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
