import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SafetyNote } from '../../components/shared/Notice'
import { PageHeader } from '../../components/shared/PageHeader'
import { toolAreas } from '../../content'
import { areaArt } from '../../components/illustrations/Illustrations'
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
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {[...toolAreas]
            .sort((a, b) => (a.id === 'bias-lab' ? -1 : b.id === 'bias-lab' ? 1 : 0))
            .map((area) => {
              const Art = areaArt[area.id]
              const tools = toolRegistry[area.id] ?? []
              const featured = area.id === 'bias-lab'
              return (
                <li key={area.id} className={featured ? 'md:col-span-2 lg:col-span-6' : 'lg:col-span-3 xl:col-span-2'}>
                  <Link
                    to={`/apply/${area.id}`}
                    className={`group flex h-full flex-col gap-4 rounded-(--radius-card) border p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift ${
                      featured ? 'border-transparent bg-hero text-hero-ink sm:flex-row sm:items-center sm:p-7' : 'border-line bg-surface-raised'
                    }`}
                  >
                    <Art className={featured ? 'w-full max-w-64 shrink-0' : 'w-full'} />
                    <div className="min-w-0 flex-1">
                      {featured && <p className="text-xs font-semibold uppercase tracking-[0.18em] text-hero-accent">The centerpiece</p>}
                      <h2 className={`flex items-center gap-2 font-serif ${featured ? 'text-3xl' : 'text-2xl text-ink'}`}>
                        {area.title}
                        <ArrowRight className="size-5 opacity-60 transition group-hover:translate-x-0.5" aria-hidden="true" />
                      </h2>
                      <p className={featured ? 'mt-1 opacity-90' : 'mt-1 text-ink-muted'}>{area.tagline}</p>
                      <ul className={`mt-3 space-y-1 text-sm ${featured ? 'opacity-90 sm:columns-2' : 'text-ink-muted'}`}>
                        {(tools.length ? tools.map((t) => t.title) : area.tools).map((t) => (
                          <li key={t} className="flex gap-2">
                            <span aria-hidden="true" className={featured ? 'text-hero-accent' : 'text-assess'}>
                              ·
                            </span>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Link>
                </li>
              )
            })}
        </ul>
      </div>
    </>
  )
}
