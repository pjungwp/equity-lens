import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Card } from '../components/cards/Card'
import { InDevelopment, SafetyNote } from '../components/shared/Notice'
import { PageHeader } from '../components/shared/PageHeader'
import { toolAreas } from '../content'
import { toolIcons } from '../content/stageStyles'

export default function Apply() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
  }, [hash])

  return (
    <>
      <PageHeader eyebrow="Stage 03" title="Apply">
        Practical equity tools built on four strategies: Question, Reflect, Connect and Teach.
      </PageHeader>
      <div className="space-y-4">
        <InDevelopment phase={4}>
          The tools arrive in phases 4 and 5. Each will follow the same steps: select a task, enter information, review
          findings, revise or reflect, then copy or export.
        </InDevelopment>
        <SafetyNote>
          Do not enter patient information. Every tool will say whether its result comes from a fixed rule, a curated
          example, or an external AI model.
        </SafetyNote>
        <div className="grid gap-4 md:grid-cols-2">
          {toolAreas.map((area) => {
            const Icon = toolIcons[area.id]
            return (
              <section key={area.id} id={area.id} aria-labelledby={`${area.id}-title`} className="scroll-mt-24">
                <Card className="h-full">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-apply-soft text-apply">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 id={`${area.id}-title`} className="font-semibold text-ink">
                        {area.title}
                      </h2>
                      <p className="text-sm text-ink-muted">{area.tagline}</p>
                    </div>
                  </div>
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                    {area.tools.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-ink-muted">Planned for phase {area.phase}</p>
                </Card>
              </section>
            )
          })}
        </div>
      </div>
    </>
  )
}
