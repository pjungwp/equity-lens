import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { modules, toolAreas } from '../content/curriculum'
import { areaTone, pillarIds, toolIcons } from '../content/stageStyles'
import { nextStep } from '../engines/journey'
import { PillarInfoButton } from '../modules/apply/PillarInfoButton'
import applyImg from '../assets/home/apply.webp'
import assessImg from '../assets/home/assess.webp'
import learnImg from '../assets/home/learn.webp'

type Section = { step: 1 | 2 | 3; to: string; title: string; detail: string; img: string; bg: string }
const sections: Section[] = [
  { step: 1, to: '/learn', title: 'Learn', detail: 'Understand AI bias', img: learnImg, bg: 'bg-learn' },
  { step: 2, to: '/assess', title: 'Assess', detail: 'Test your knowledge', img: assessImg, bg: 'bg-assess' },
  { step: 3, to: '/apply', title: 'Apply', detail: 'Put learning into practice', img: applyImg, bg: 'bg-apply' },
]
// Module order comes from the light curriculum outline; screen and question ids load with the
// content chunk just after first paint, so the full lectures stay out of the home bundle.
type JourneyData = { lectures: { id: string; firstScreenId: string }[]; questionIds: string[] }
const outline: JourneyData = { lectures: modules.map((m) => ({ id: m.id, firstScreenId: '' })), questionIds: [] }
let loaded: JourneyData | null = null
function useJourneyData() {
  const [data, setData] = useState<JourneyData>(loaded ?? outline)
  useEffect(() => {
    if (loaded) return
    let live = true
    import('../content').then(({ lectures, questions }) => {
      loaded = { lectures: lectures.map((l) => ({ id: l.id, firstScreenId: l.screens[0].id })), questionIds: questions.map((q) => q.id) }
      if (live) setData(loaded)
    })
    return () => {
      live = false
    }
  }, [])
  return data
}
const shortTitle = (id: string) => modules.find((m) => m.id === id)?.short ?? ''

const press = 'transition duration-150 hover:brightness-[1.06] active:scale-[0.985]'

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length
  const pillars = pillarIds.map((id) => toolAreas.find((a) => a.id === id)!)
  const data = useJourneyData()
  const journey = nextStep(progress, data.lectures, data.questionIds, shortTitle)
  const stepDone = { 1: journey.learnDone, 2: journey.assessDone, 3: journey.applyDone }

  return (
    <div className="@container space-y-2.5 @min-[620px]:space-y-4 @min-[1000px]:space-y-5">
      <div className="grid gap-2.5 @min-[620px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] @min-[620px]:items-center @min-[620px]:gap-5">
        <header>
          <h1 className="text-[clamp(1.25rem,6.2cqi,1.6rem)] leading-tight font-extrabold tracking-tight text-ink @min-[620px]:text-3xl @min-[1000px]:text-[2.1rem]">
            <span className="sr-only">Equity Lens: </span>See beyond the assumption.
          </h1>
          <p className="mt-0.5 text-sm text-ink-muted [@media(max-height:600px)]:hidden @min-[620px]:mt-1 @min-[620px]:text-base @min-[1000px]:text-lg">Discover how AI can amplify bias, and how you can help interrupt it.</p>
          <p className="mt-1 hidden text-xs font-semibold tracking-wide text-ink-muted @min-[620px]:block">Free · Self-paced · No account needed</p>
        </header>

        <Link
          to={journey.to}
          className={`group flex min-h-14 items-center gap-3 rounded-2xl bg-highlight px-4 py-2.5 @min-[620px]:py-3 text-forest shadow-soft ring-1 ring-forest/10 ${press}`}
        >
          <span className="min-w-0 flex-1">
            <span className="mb-0.5 inline-block rounded-full bg-forest px-2 py-0.5 text-[0.68rem] font-bold tracking-[0.14em] text-highlight uppercase">
              {journey.stage === 'start' ? 'Start here' : 'Next step'}
            </span>
            <span className="block text-lg leading-tight font-extrabold @min-[620px]:text-xl">{journey.label}</span>
            <span className="block text-[0.8rem] leading-snug font-medium @min-[620px]:text-sm [@media(max-height:700px)]:max-[619px]:hidden">{journey.detail}</span>
          </span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-highlight transition-transform group-hover:translate-x-0.5" aria-hidden="true">
            <ArrowRight className="size-5" />
          </span>
        </Link>
      </div>

      <nav aria-labelledby="journey-title">
        <h2 id="journey-title" className="mb-1 text-xs font-bold tracking-wide text-ink-muted uppercase @min-[620px]:mb-2 @min-[620px]:text-sm">
          Your learning journey
        </h2>
        <ol className="grid grid-cols-3 gap-2 @min-[620px]:gap-3 @min-[1000px]:gap-4">
          {sections.map((s) => {
            const isLearn = s.to === '/learn'
            const complete = stepDone[s.step]
            const current = s.step === journey.currentStep && !complete
            return (
              <li key={s.to}>
                <Link
                  to={s.to}
                  aria-current={current ? 'step' : undefined}
                  className={`relative flex h-full flex-col items-center gap-0.5 overflow-hidden rounded-2xl px-1.5 pt-2 pb-2.5 text-center text-on-accent shadow-soft ${s.bg} ${press} ${current ? 'ring-3 ring-highlight ring-offset-2 ring-offset-surface-muted' : ''} @min-[620px]:gap-1 @min-[620px]:px-4 @min-[620px]:pt-3 @min-[620px]:pb-4`}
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
                      className="relative size-[clamp(2.5rem,8.5dvh,5rem)] object-contain drop-shadow-[0_2px_6px_rgb(0_0_0/0.18)] @min-[620px]:size-[clamp(6rem,17dvh,9.5rem)]"
                    />
                  </span>
                  <span className="relative w-full min-w-0">
                    <span className="flex items-center justify-center gap-1 text-[0.6rem] font-bold tracking-[0.12em] uppercase opacity-90 @min-[620px]:text-[0.68rem]">
                      Step {s.step}
                      {complete && (
                        <>
                          <CheckCircle2 className="size-3.5 text-highlight" aria-hidden="true" />
                          <span className="sr-only">, done</span>
                        </>
                      )}
                    </span>
                    <span className="block text-base leading-tight font-extrabold tracking-tight @min-[620px]:text-2xl">{s.title}</span>
                    <span className="block text-[0.72rem] leading-tight opacity-90 @min-[620px]:text-sm">{s.detail}</span>
                    {isLearn && (
                      <span className="mx-auto mt-1 flex max-w-56 items-center gap-1.5 @min-[620px]:mt-1.5 @min-[620px]:gap-2">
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
                        <span className="tabular text-[0.68rem] font-semibold @min-[620px]:text-xs">
                          {done}/{modules.length}
                          <span className="sr-only"> modules</span>
                        </span>
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>

      <section aria-labelledby="pillars-title">
        <h2 id="pillars-title" className="mb-1 text-xs font-bold tracking-wide text-ink-muted uppercase @min-[620px]:mb-2 @min-[620px]:text-sm">
          Looking for a practical tool?
        </h2>
        <ul className="grid grid-cols-2 gap-2 @min-[620px]:gap-3 @min-[900px]:grid-cols-4 @min-[1000px]:gap-4">
          {pillars.map((area) => {
            const Icon = toolIcons[area.id]
            const t = areaTone[area.id]
            return (
              <li key={area.id} className="relative">
                <Link
                  to={`/apply/${area.id}`}
                  className={`flex h-full min-h-14 items-center gap-2 rounded-2xl p-2 pr-9 ${t.soft} ${press} @min-[620px]:min-h-24 @min-[620px]:gap-3 @min-[620px]:p-3.5 @min-[620px]:pr-10`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-xl text-on-accent ${t.solid} max-[359px]:hidden @min-[620px]:size-12`}>
                    <Icon className="size-5 @min-[620px]:size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-base leading-tight font-bold ${t.text}`}>{area.title}</span>
                    <span className="block text-[0.72rem] leading-tight text-ink @min-[620px]:text-sm @min-[620px]:leading-snug">{area.tagline}</span>
                  </span>
                </Link>
                <PillarInfoButton areaId={area.id} title={area.title} />
              </li>
            )
          })}
        </ul>
      </section>

      <nav aria-label="More" className="flex flex-wrap gap-x-5 text-sm [@media(max-height:700px)]:max-[619px]:hidden">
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
