import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { Card } from '../components/cards/Card'
import { modules, toolAreas } from '../content'
import { stages, toolIcons } from '../content/stageStyles'

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length
  const pct = Math.round((done / modules.length) * 100)

  return (
    <div className="space-y-10">
      <section aria-labelledby="hero-title" className="rounded-3xl bg-navy px-6 py-8 text-white sm:px-10 sm:py-12 dark:bg-[#17334a]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8fd6d8]">
          AI · Systemic bias · Health equity
        </p>
        <h1 id="hero-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
          See beyond the assumption.
        </h1>
        <p className="mt-3 max-w-xl text-[#d5e2ec]">
          Understand how AI can amplify inequity and learn how to use it more responsibly.
        </p>
        <Link
          to="/learn"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 font-semibold text-navy hover:bg-[#e6f3f3]"
        >
          Start learning <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>

      <section aria-labelledby="progress-title" className="grid gap-4 md:grid-cols-[1fr_2fr]">
        <Card>
          <h2 id="progress-title" className="text-sm font-semibold text-ink-muted">
            Your learning progress
          </h2>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {done} of {modules.length} modules
          </p>
          <div
            className="mt-3 h-2 rounded-full bg-surface-muted"
            role="progressbar"
            aria-label="Modules completed"
            aria-valuemin={0}
            aria-valuemax={modules.length}
            aria-valuenow={done}
          >
            <div className="h-2 rounded-full bg-learn" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-3 text-xs text-ink-muted">Saved only in this browser.</p>
        </Card>

        <ul className="grid gap-3 sm:grid-cols-3">
          {stages.map((s) => {
            const Icon = s.icon
            return (
              <li key={s.id}>
                <Link
                  to={s.to}
                  className="flex h-full min-h-24 items-center gap-3 rounded-2xl border border-line bg-surface-raised p-4 hover:border-ink-muted sm:flex-col sm:items-start"
                >
                  <span className={`grid size-10 place-items-center rounded-xl ${s.tone}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{s.label}</span>
                    <span className="block text-sm text-ink-muted">{s.detail}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="tools-title">
        <h2 id="tools-title" className="mb-3 text-lg font-semibold text-ink">
          Quick access to equity tools
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {toolAreas.map((area) => {
            const Icon = toolIcons[area.id]
            return (
              <li key={area.id}>
                <Link
                  to={`/apply#${area.id}`}
                  className="flex h-full min-h-20 flex-col gap-2 rounded-2xl border border-line bg-surface-raised p-4 hover:border-ink-muted"
                >
                  <Icon className="size-5 text-apply" aria-hidden="true" />
                  <span className="font-semibold text-ink">{area.title}</span>
                  <span className="text-sm text-ink-muted">{area.tagline}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
