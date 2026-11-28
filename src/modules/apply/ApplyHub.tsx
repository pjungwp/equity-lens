import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/cards/Card'
import { SafetyNote } from '../../components/shared/Notice'
import { PageHeader } from '../../components/shared/PageHeader'
import { toolAreas } from '../../content'
import { toolIcons } from '../../content/stageStyles'
import { toolRegistry } from './registry'

export default function ApplyHub() {
  return (
    <>
      <PageHeader eyebrow="Stage 03" title="Apply">
        Practical equity tools built on four strategies, Question, Reflect, Connect and Teach, plus a Bias Lab and a
        governance toolkit. No lectures are required first.
      </PageHeader>
      <div className="space-y-4">
        <SafetyNote>
          Do not enter patient information. Text is processed in your browser and not saved. Every tool says whether its
          result comes from fixed rules, a curated example, or an external AI model you ran yourself.
        </SafetyNote>
        <ul className="grid gap-4 md:grid-cols-2">
          {toolAreas.map((area) => {
            const Icon = toolIcons[area.id]
            const tools = toolRegistry[area.id] ?? []
            return (
              <li key={area.id}>
                <Link to={`/apply/${area.id}`} className="block h-full rounded-2xl focus-visible:outline-offset-4">
                  <Card className="h-full hover:border-ink-muted">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-apply-soft text-apply">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="font-semibold text-ink">{area.title}</h2>
                        <p className="text-sm text-ink-muted">{area.tagline}</p>
                      </div>
                      <ArrowRight className="size-5 text-ink-muted" aria-hidden="true" />
                    </div>
                    <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                      {(tools.length ? tools.map((t) => t.title) : area.tools).map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </Card>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
