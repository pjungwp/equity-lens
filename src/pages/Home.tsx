import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { HeroArt, areaArt } from '../components/illustrations/Illustrations'
import { modules, toolAreas } from '../content/curriculum'
import { stages } from '../content/stageStyles'

const tile =
  'group relative flex h-full flex-col overflow-hidden rounded-(--radius-card) border border-line bg-surface-raised p-5 shadow-soft transition duration-300 ease-(--ease-gentle) hover:-translate-y-0.5 hover:shadow-lift'

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length
  const pct = Math.round((done / modules.length) * 100)
  const next = modules.find((m) => !progress.completedModules.includes(m.id))
  const featured = toolAreas.find((a) => a.id === 'bias-lab')!
  const four = toolAreas.filter((a) => ['question', 'reflect', 'connect', 'teach'].includes(a.id))
  const governance = toolAreas.find((a) => a.id === 'governance')!
  const FeaturedArt = areaArt['bias-lab']
  const GovArt = areaArt.governance

  return (
    <div className="grid animate-rise gap-4 lg:grid-cols-6">
      {/* Hero */}
      <section
        aria-labelledby="hero-title"
        className="relative overflow-hidden rounded-(--radius-hero) bg-hero px-6 py-9 text-hero-ink sm:px-10 sm:py-12 lg:col-span-4 lg:row-span-2"
      >
        <HeroArt className="pointer-events-none absolute -right-8 -bottom-6 w-40 opacity-40 sm:w-52 sm:opacity-95" />
        <div className="relative max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hero-accent">AI · Systemic bias · Health equity</p>
          <h1 id="hero-title" className="mt-4 text-4xl leading-[1.05] sm:text-[3.4rem]">
            See beyond the <em className="font-serif italic text-hero-accent">assumption.</em>
          </h1>
          <p className="mt-4 max-w-sm text-lg leading-relaxed opacity-90">
            Understand how AI can amplify inequity, and learn to use it more responsibly in care and teaching.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/learn"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-hero-accent px-5 font-semibold text-forest transition hover:-translate-y-px"
            >
              Start learning <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/apply/bias-lab"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hero-ink/40 px-5 font-semibold transition hover:bg-hero-ink/10"
            >
              Open the Bias Lab
            </Link>
          </div>
        </div>
      </section>

      {/* Progress */}
      <section aria-labelledby="progress-title" className={`${tile.replace('bg-surface-raised', 'bg-apply-soft')} lg:col-span-2`}>
        <h2 id="progress-title" className="font-sans text-sm font-semibold text-ink-muted">
          Your learning progress
        </h2>
        <p className="tabular mt-3 font-serif text-5xl text-ink">
          {done}
          <span className="text-2xl text-ink-muted"> / {modules.length}</span>
        </p>
        <p className="text-sm text-ink-muted">modules completed</p>
        <div
          className="mt-4 h-2.5 rounded-full bg-surface"
          role="progressbar"
          aria-label="Modules completed"
          aria-valuemin={0}
          aria-valuemax={modules.length}
          aria-valuenow={done}
        >
          <div className="h-2.5 rounded-full bg-learn transition-[width] duration-700" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-auto pt-4 text-xs text-ink-muted">Saved only in this browser.</p>
      </section>

      {/* Continue */}
      <Link to={next ? `/learn/${next.id}` : '/assess'} className={`${tile} lg:col-span-2`}>
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-assess">{next ? `Up next · Module ${next.number}` : 'All modules done'}</span>
        <span className="mt-2 font-serif text-2xl leading-snug text-ink">{next ? next.title : 'Test yourself with the comprehensive assessment'}</span>
        {next && <span className="mt-2 text-sm text-ink-muted">{next.objective}</span>}
        <ArrowUpRight className="mt-auto size-5 self-end text-ink-muted transition group-hover:text-ink" aria-hidden="true" />
      </Link>

      {/* Learn / Assess / Apply */}
      <nav aria-label="Learning path" className="lg:col-span-6">
        <ol className="grid gap-4 sm:grid-cols-3">
          {stages.map((s, i) => {
            const Icon = s.icon
            return (
              <li key={s.id}>
                <Link to={s.to} className={`${tile} flex-row items-center gap-4`}>
                  <span className={`grid size-12 shrink-0 place-items-center rounded-full ${s.tone}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="tabular block text-xs font-semibold text-ink-muted">Step {i + 1}</span>
                    <span className="block font-serif text-xl text-ink">{s.label}</span>
                    <span className="block text-sm text-ink-muted">{s.detail}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Featured: Bias Lab */}
      <Link to="/apply/bias-lab" className={`${tile} sm:flex-row sm:items-center sm:gap-6 lg:col-span-4`}>
        <FeaturedArt className="w-full max-w-56 shrink-0 sm:w-56" />
        <span className="mt-4 sm:mt-0">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-assess">Featured</span>
          <span className="mt-1 block font-serif text-3xl text-ink">{featured.title}</span>
          <span className="mt-2 block text-ink-muted">
            Same patient, different story. Watch how one changed detail changes the answer, and run the experiment in your own AI tool.
          </span>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-learn">
            Explore the lab <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </span>
      </Link>

      {/* Editorial pause */}
      <figure className={`${tile.replace('bg-surface-raised', 'bg-brand-soft')} justify-between lg:col-span-2`}>
        <Quote className="size-6 text-assess" aria-hidden="true" />
        <blockquote className="mt-3 font-serif text-xl leading-snug text-ink italic">
          Bias is systemic and cumulative, not simply a defective algorithm.
        </blockquote>
        <figcaption className="mt-3 text-sm text-ink-muted">Key message, Module 1</figcaption>
      </figure>

      {/* Four practice areas */}
      <section aria-labelledby="tools-title" className="lg:col-span-6">
        <h2 id="tools-title" className="mt-6 mb-4 text-2xl text-ink">
          Equity tools for everyday practice
        </h2>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {four.map((area) => {
            const Art = areaArt[area.id]
            return (
              <li key={area.id}>
                <Link to={`/apply/${area.id}`} className={tile}>
                  <Art className="-mx-1 -mt-1 mb-3 w-[calc(100%+0.5rem)]" />
                  <span className="font-serif text-xl text-ink">{area.title}</span>
                  <span className="mt-1 text-sm text-ink-muted">{area.tagline}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <Link to="/apply/governance" className={`${tile} flex-row items-center gap-5 lg:col-span-6`}>
        <GovArt className="w-28 shrink-0 sm:w-36" />
        <span>
          <span className="block font-serif text-2xl text-ink">{governance.title}</span>
          <span className="mt-1 block text-ink-muted">{governance.tagline}</span>
        </span>
        <ArrowUpRight className="ml-auto size-5 shrink-0 text-ink-muted transition group-hover:text-ink" aria-hidden="true" />
      </Link>
    </div>
  )
}
