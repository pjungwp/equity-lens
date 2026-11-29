import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { modules, toolAreas } from '../content/curriculum'
import { areaTone, pillarIds, toolIcons } from '../content/stageStyles'
import { PillarInfoButton } from '../modules/apply/PillarInfoButton'
import applyImg from '../assets/home/apply.webp'
import assessImg from '../assets/home/assess.webp'
import learnImg from '../assets/home/learn.webp'

type Section = { to: string; title: string; detail: string; img: string; bg: string }
const sections: Section[] = [
  { to: '/learn', title: 'Learn', detail: 'Explore AI bias', img: learnImg, bg: 'bg-learn' },
  { to: '/assess', title: 'Assess', detail: 'Test yourself', img: assessImg, bg: 'bg-assess' },
  { to: '/apply', title: 'Apply', detail: 'Put it into practice', img: applyImg, bg: 'bg-apply' },
]

const press = 'transition duration-150 hover:brightness-[1.06] active:scale-[0.985]'

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length
  const pillars = pillarIds.map((id) => toolAreas.find((a) => a.id === id)!)

  return (
    <div className="@container space-y-3 @min-[620px]:space-y-4 @min-[1000px]:space-y-5">
      <h1 className="sr-only">Equity Lens: learn, assess and apply</h1>

      <nav aria-label="Sections">
        <ul className="grid gap-2 @min-[620px]:grid-cols-3 @min-[620px]:gap-3 @min-[1000px]:gap-4">
          {sections.map((s) => {
            const isLearn = s.to === '/learn'
            return (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className={`relative flex h-full items-center gap-3 overflow-hidden rounded-2xl py-2 pr-3 pl-2 text-on-accent shadow-soft ${s.bg} ${press} @min-[620px]:flex-col @min-[620px]:gap-1 @min-[620px]:px-4 @min-[620px]:pt-3 @min-[620px]:pb-4 @min-[620px]:text-center`}
                >
                  <span className="relative grid shrink-0 place-items-center">
                    {/* Soft circle behind the illustration for depth; decorative. */}
                    <span aria-hidden="true" className="absolute inset-[-4%] rounded-full bg-white/12" />
                    <img
                      src={s.img}
                      alt=""
                      width={320}
                      height={320}
                      decoding="async"
                      className="relative size-[clamp(4.75rem,11dvh,5.75rem)] object-contain drop-shadow-[0_2px_6px_rgb(0_0_0/0.18)] @min-[620px]:size-[clamp(7rem,22dvh,11rem)]"
                    />
                  </span>
                  <span className="relative min-w-0 flex-1 @min-[620px]:w-full @min-[620px]:flex-none">
                    <span className="block text-xl leading-tight font-extrabold tracking-tight @min-[620px]:text-2xl">{s.title}</span>
                    <span className="block text-sm opacity-90">{s.detail}</span>
                    {isLearn && (
                      <span className="mt-1.5 flex items-center gap-2 @min-[620px]:mx-auto @min-[620px]:max-w-56">
                        <span
                          className="h-1.5 flex-1 rounded-full bg-white/25"
                          role="progressbar"
                          aria-label="Modules completed"
                          aria-valuemin={0}
                          aria-valuemax={modules.length}
                          aria-valuenow={done}
                        >
                          <span className="block h-1.5 rounded-full bg-highlight" style={{ width: `${(done / modules.length) * 100}%` }} />
                        </span>
                        <span className="tabular text-xs font-semibold">
                          {done}/{modules.length}
                          <span className="sr-only"> modules</span>
                        </span>
                      </span>
                    )}
                  </span>
                  <ChevronRight className="relative size-5 shrink-0 opacity-80 @min-[620px]:hidden" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <section aria-labelledby="pillars-title">
        <h2 id="pillars-title" className="mb-1.5 text-sm font-bold tracking-wide text-ink-muted uppercase @min-[620px]:mb-2">
          Four pillars
        </h2>
        <ul className="grid grid-cols-2 gap-2 @min-[620px]:gap-3 @min-[760px]:grid-cols-4 @min-[1000px]:gap-4">
          {pillars.map((area) => {
            const Icon = toolIcons[area.id]
            const t = areaTone[area.id]
            return (
              <li key={area.id} className="relative">
                <Link
                  to={`/apply/${area.id}`}
                  className={`flex h-full min-h-16 items-center gap-2.5 rounded-2xl p-2.5 pr-9 ${t.soft} ${press} @min-[620px]:min-h-24 @min-[620px]:gap-3 @min-[620px]:p-3.5 @min-[620px]:pr-10`}
                >
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-on-accent ${t.solid} @min-[620px]:size-12`}>
                    <Icon className="size-5 @min-[620px]:size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-base leading-tight font-bold ${t.text}`}>{area.title}</span>
                    <span className="block text-[0.8rem] leading-snug text-ink @min-[620px]:text-sm">{area.tagline}</span>
                  </span>
                </Link>
                <PillarInfoButton areaId={area.id} title={area.title} />
              </li>
            )
          })}
        </ul>
      </section>

      <nav aria-label="More" className="flex flex-wrap gap-x-5 text-sm">
        {[
          ['/evidence', 'References'],
          ['/article', 'Article'],
          ['/about', 'About'],
        ].map(([to, label]) => (
          <Link key={to} to={to} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
            {label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
