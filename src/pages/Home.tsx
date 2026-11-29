import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { modules, toolAreas } from '../content/curriculum'
import { areaTone, pillarIds, toolIcons } from '../content/stageStyles'
import { nextStep } from '../engines/journey'
import { PillarInfoButton } from '../modules/apply/PillarInfoButton'
import assessImg from '../assets/home/assess.webp'
import learnImg from '../assets/home/learn.webp'

type Card = { step: 1 | 2; key: 'learn' | 'assess'; title: string; detail: string; img: string; bg: string }
const cards: Card[] = [
  { step: 1, key: 'learn', title: 'Learn', detail: 'Understand AI bias', img: learnImg, bg: 'bg-learn' },
  { step: 2, key: 'assess', title: 'Assess', detail: 'Test your knowledge', img: assessImg, bg: 'bg-assess' },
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
const chip = 'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.62rem] font-bold tracking-[0.12em] uppercase'

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length
  const pillars = pillarIds.map((id) => toolAreas.find((a) => a.id === id)!)
  const data = useJourneyData()
  const journey = nextStep(progress, data.lectures, data.questionIds, shortTitle)

  // Start, continue and progress live inside the card they belong to; no separate banner.
  const status = {
    learn: {
      cta: journey.stage === 'start' ? 'Begin Learning' : journey.stage === 'continue' ? 'Continue Learning' : 'Review modules',
      short: journey.stage === 'start' ? 'Begin' : journey.stage === 'continue' ? 'Continue' : 'Review',
      to: journey.stage === 'start' || journey.stage === 'continue' ? journey.to : '/learn',
      badge: journey.stage === 'start' ? 'Start here' : journey.learnDone ? 'Done' : null,
      current: journey.stage === 'start' || journey.stage === 'continue',
      done: journey.learnDone,
    },
    assess: {
      cta: journey.assessDone ? 'Review your answers' : 'Take the Assessment',
      short: journey.assessDone ? 'Review' : 'Start',
      to: journey.stage === 'assess' ? journey.to : journey.assessDone ? '/assess' : '/assess/quiz/comprehensive',
      badge: journey.assessDone ? 'Done' : null,
      current: journey.stage === 'assess',
      done: journey.assessDone,
    },
  }

  return (
    // Fills exactly the space under the header (the shell is 100dvh on Home): rows share the height
    // with flex ratios, and illustrations, icons and type scale with it, so the landing never scrolls.
    <div className="@container mx-auto flex min-h-0 w-full max-w-[1100px] flex-1 flex-col gap-2.5 [@media(min-height:740px)]:gap-3.5 @min-[620px]:gap-4 [@media(min-height:960px)]:max-h-[46rem]">
      <header className="shrink-0">
        <h1 className="text-[clamp(1.3rem,6.4cqi,1.7rem)] leading-tight font-extrabold tracking-tight text-ink @min-[620px]:text-[clamp(1.7rem,min(6dvh,3.4cqi),3rem)]">
          <span className="sr-only">Equity Lens: </span>See beyond the assumption.
        </h1>
        <p className="text-[clamp(0.85rem,2.1dvh,1.3rem)] leading-snug text-ink-muted @min-[620px]:text-[clamp(1rem,min(2.8dvh,1.9cqi),1.5rem)] [@media(max-height:600px)]:hidden">
          Discover how AI can amplify bias, and how you can help interrupt it.
        </p>
        <p className="mt-0.5 text-[clamp(0.7rem,1.5dvh,0.9rem)] font-medium text-ink-muted [@media(max-height:720px)]:hidden">
          Free · Self-paced · No account needed
        </p>
      </header>

      <nav aria-label="Learn and assess" className="min-h-0 flex-[1.2]">
        <ol className="grid h-full grid-rows-2 gap-2 @min-[250px]:grid-cols-2 @min-[250px]:grid-rows-1 @min-[620px]:gap-3 @min-[1000px]:gap-4">
          {cards.map((c) => {
            const st = status[c.key]
            return (
              <li key={c.key} className="min-h-0">
                <Link
                  to={st.to}
                  aria-current={st.current ? 'step' : undefined}
                  className={`relative flex h-full flex-col items-center gap-1 overflow-hidden rounded-2xl px-2 pt-2 pb-2.5 text-center text-on-accent shadow-soft ${c.bg} ${press} ${st.current ? 'ring-3 ring-highlight ring-offset-2 ring-offset-surface-muted' : ''} @min-[620px]:flex-row @min-[620px]:gap-4 @min-[620px]:p-4 @min-[620px]:text-left`}
                >
                  <span className="relative w-full min-h-0 flex-1 [container-type:size] @min-[620px]:h-full @min-[620px]:w-[46%] @min-[620px]:flex-none">
                    {/* Soft circle behind the illustration for depth; decorative. */}
                    <span aria-hidden="true" className="absolute top-1/2 left-1/2 size-[min(96cqmin,22rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/12" />
                    <img
                      src={c.img}
                      alt=""
                      width={320}
                      height={320}
                      decoding="async"
                      className="absolute inset-0 m-auto size-full max-h-[17rem] object-contain @min-[620px]:max-h-[21rem] drop-shadow-[0_2px_6px_rgb(0_0_0/0.18)]"
                    />
                  </span>
                  <span className="@container/txt relative w-full min-w-0 shrink-0 @min-[620px]:w-auto @min-[620px]:flex-1">
                    <span className="flex flex-wrap items-center justify-center gap-1.5 @min-[620px]:justify-start">
                      <span className="text-[clamp(0.6rem,1.4dvh,0.78rem)] font-bold tracking-[0.14em] uppercase opacity-90 @min-[620px]:text-[clamp(0.72rem,min(2dvh,1.3cqi),1.05rem)]">Step {c.step}</span>
                      {st.badge && (
                        <span className={`${chip} ${st.done ? 'bg-white/20 text-on-accent' : 'bg-highlight text-forest'}`}>
                          {st.done && <CheckCircle2 className="size-3" aria-hidden="true" />}
                          {st.badge}
                        </span>
                      )}
                    </span>
                    <span className="block text-[clamp(1.15rem,3.4dvh,2.1rem)] leading-tight font-extrabold tracking-tight @min-[620px]:text-[clamp(1.75rem,min(7dvh,4cqi),3.6rem)]">{c.title}</span>
                    <span className="block text-[clamp(0.78rem,1.9dvh,1.15rem)] leading-tight opacity-90 @min-[620px]:text-[clamp(1rem,min(3dvh,2cqi),1.6rem)]">{c.detail}</span>
                    {c.key === 'learn' && (
                      <span className="mx-auto mt-1.5 flex max-w-60 items-center gap-1.5 @min-[620px]:mx-0 @min-[620px]:gap-2">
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
                        <span className="tabular text-[clamp(0.68rem,1.5dvh,0.85rem)] font-semibold whitespace-nowrap @min-[620px]:text-[clamp(0.8rem,min(2.2dvh,1.4cqi),1.15rem)]">
                          {done}/{modules.length} modules
                        </span>
                      </span>
                    )}
                    <span
                      className={`mt-1.5 inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[clamp(0.74rem,1.8dvh,1.05rem)] font-bold whitespace-nowrap shadow-soft @min-[620px]:mt-3 @min-[620px]:min-h-11 @min-[620px]:px-6 @min-[620px]:text-[clamp(0.95rem,min(2.6dvh,1.6cqi),1.35rem)] @min-[620px]:min-h-[clamp(2.75rem,6.5dvh,3.5rem)] ${c.key === 'learn' ? 'bg-highlight text-forest' : 'bg-[#fbf7ee] text-forest'}`}
                    >
                      <span className="@max-[205px]/txt:hidden">{st.cta}</span>
                      <span className="hidden @max-[205px]/txt:inline">{st.short}</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>

      <section id="apply" aria-labelledby="apply-title" className="flex min-h-0 flex-1 scroll-mt-24 flex-col @min-[900px]:flex-[0.7]">
        <div className="mb-1.5 flex shrink-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 @min-[620px]:mb-2.5 @min-[620px]:gap-x-4">
          <Wrench className="size-[clamp(1.4rem,3.6dvh,2.6rem)] shrink-0 text-apply" aria-hidden="true" />
          <span className="text-[clamp(0.72rem,1.7dvh,1.05rem)] font-extrabold tracking-[0.12em] text-ink uppercase @min-[620px]:text-[clamp(0.9rem,min(2.6dvh,1.6cqi),1.4rem)]">Step 3</span>
          <h2 id="apply-title" className="text-[clamp(1.25rem,3.6dvh,2.3rem)] leading-tight font-extrabold text-ink @min-[620px]:text-[clamp(1.6rem,min(5.5dvh,3.2cqi),2.8rem)]">
            Apply
          </h2>
          {journey.stage === 'apply' && <span className={`${chip} bg-highlight text-forest`}>Next step</span>}
          {journey.applyDone && (
            <span className={`${chip} bg-apply-soft text-apply`}>
              <CheckCircle2 className="size-3" aria-hidden="true" /> Done
            </span>
          )}
          <span className="hidden h-7 w-px bg-line @min-[620px]:block" aria-hidden="true" />
          <p className="w-full text-[clamp(0.78rem,1.9dvh,1.2rem)] text-ink-muted @min-[620px]:w-auto @min-[620px]:text-[clamp(0.95rem,min(2.8dvh,1.8cqi),1.45rem)]">Four tools to put learning into practice.</p>
        </div>
        <ul className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 @min-[620px]:gap-3 @min-[900px]:grid-cols-4 @min-[900px]:grid-rows-1 @min-[1000px]:gap-4">
          {pillars.map((area) => {
            const Icon = toolIcons[area.id]
            const t = areaTone[area.id]
            return (
              <li key={area.id} className="relative min-h-0">
                <Link
                  to={`/apply/${area.id}`}
                  className={`flex h-full items-center gap-2 overflow-hidden rounded-2xl p-2 pr-11 ${t.soft} ${press} @min-[620px]:gap-3 @min-[620px]:p-3.5 @min-[620px]:pr-10`}
                >
                  <span className={`grid size-[clamp(2.1rem,min(6dvh,11cqi),3.5rem)] shrink-0 place-items-center rounded-xl text-on-accent ${t.solid} @max-[419px]:hidden @min-[620px]:size-[clamp(2.75rem,min(9dvh,5cqi),4.5rem)]`}>
                    <Icon className="size-[55%]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-[clamp(0.95rem,min(2.5dvh,5cqi),1.4rem)] leading-tight font-bold ${t.text} @min-[620px]:text-[clamp(1.1rem,min(3.6dvh,2cqi),1.7rem)]`}>{area.title}</span>
                    <span className="block text-[clamp(0.72rem,min(1.8dvh,3.8cqi),1.02rem)] leading-tight text-ink @min-[620px]:text-[clamp(0.85rem,min(2.4dvh,1.4cqi),1.1rem)]">{area.tagline}</span>
                  </span>
                  <ArrowRight className={`ml-auto hidden size-5 shrink-0 ${t.text} @min-[620px]:block`} aria-hidden="true" />
                </Link>
                <PillarInfoButton areaId={area.id} title={area.title} />
              </li>
            )
          })}
        </ul>
      </section>

      <nav aria-label="More" className="flex shrink-0 flex-wrap gap-x-5 text-sm [@media(max-height:700px)]:max-[619px]:hidden">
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
