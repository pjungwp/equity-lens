import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Wrench } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../app/AppProvider'
import { modules, toolAreas } from '../content/curriculum'
import { areaTone, pillarIds } from '../content/stageStyles'
import { pillarArt } from '../content/pillarArt'
import { PillarInfoButton } from '../modules/apply/PillarInfoButton'
import { nextStep } from '../engines/journey'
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

// Returning learners can fold Steps 1 and 2 away so the tools fill the screen; remembered on this device.
const STEPS_KEY = 'el-steps-collapsed'
function readCollapsed() {
  try {
    return localStorage.getItem(STEPS_KEY) === '1'
  } catch {
    return false
  }
}

const press = 'transition duration-150 hover:brightness-[1.06] active:scale-[0.985]'
const chip = 'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.62rem] font-bold tracking-[0.12em] uppercase'

export default function Home() {
  const { progress } = useApp()
  const done = progress.completedModules.filter((id) => modules.some((m) => m.id === id)).length
  const pillars = pillarIds.map((id) => toolAreas.find((a) => a.id === id)!)
  const data = useJourneyData()
  const journey = nextStep(progress, data.lectures, data.questionIds, shortTitle)
  const [collapsed, setCollapsedState] = useState(readCollapsed)
  const setCollapsed = (v: boolean) => {
    setCollapsedState(v)
    try {
      localStorage.setItem(STEPS_KEY, v ? '1' : '0')
    } catch {
      /* storage unavailable: keep the choice for this visit only */
    }
  }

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
    // Fills the space under the header (the shell is 100dvh on Home). Rows share the height up to a
    // cap, the block is centred on tall windows, and type and illustrations scale with the space.
    <div className="@container/home mx-auto flex min-h-0 w-full max-w-[1100px] flex-1 flex-col justify-center gap-2.5 [@media(max-height:660px)]:gap-1.5 [@media(min-height:740px)]:gap-3.5 @min-[620px]/home:gap-4 @min-[1000px]/home:gap-5">
      <header className="relative flex shrink-0 items-start gap-2">
        <div className="min-w-0 flex-1">
        <h1 className={`text-[clamp(1.25rem,6cqi,1.7rem)] ${collapsed ? '' : '@max-[619px]/home:pr-9'} leading-tight font-extrabold tracking-tight text-ink @min-[620px]/home:text-[clamp(1.75rem,min(6dvh,3.6cqi),2.75rem)]`}>
          <span className="sr-only">Equity Lens: </span>See beyond the assumption.
        </h1>
        <p className="text-[clamp(0.85rem,2.1dvh,1.1rem)] leading-snug text-ink-muted @min-[620px]/home:text-[clamp(1rem,min(2.8dvh,1.8cqi),1.3rem)]">
          Understand AI bias and learn how to interrupt it.
        </p>
        </div>
        {!collapsed && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-expanded="true"
            aria-controls="steps"
            title="Hide steps 1–2"
            className="absolute -top-2 -right-2 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 rounded-full text-sm font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink @min-[620px]/home:static @min-[620px]/home:px-3"
          >
            <ChevronUp className="size-4" aria-hidden="true" />
            <span className="@max-[619px]/home:sr-only">Hide steps 1–2</span>
          </button>
        )}
      </header>

      {collapsed ? (
        <nav id="steps" aria-label="Learn and assess" className="flex shrink-0 flex-wrap items-center gap-2">
          {cards.map((c) => {
            const st = status[c.key]
            return (
              <Link
                key={c.key}
                to={st.to}
                aria-current={st.current ? 'step' : undefined}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-on-accent shadow-soft ${c.bg} ${press} ${st.current ? 'ring-2 ring-highlight ring-offset-2 ring-offset-surface-muted' : ''}`}
              >
                <span className="text-[0.7rem] font-bold tracking-[0.12em] uppercase opacity-90 @max-[459px]/home:hidden">Step {c.step}</span>
                {c.title}
                {st.done && <CheckCircle2 className="size-4" aria-label="done" />}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )
          })}
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-expanded="false"
            aria-controls="steps"
            className="ml-auto inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-ink-muted hover:bg-surface-muted hover:text-ink"
          >
            <ChevronDown className="size-4" aria-hidden="true" />
            Show<span className="@max-[459px]/home:hidden"> steps</span>
          </button>
        </nav>
      ) : (
      <nav id="steps" aria-label="Learn and assess" className="min-h-0 flex-[1.32] @min-[620px]/home:max-h-[17.5rem] @min-[620px]/home:flex-[1.2] @min-[900px]/home:max-h-[16.5rem]">
        <ol className="grid h-full grid-rows-2 gap-2 @min-[620px]/home:grid-cols-2 @min-[620px]/home:grid-rows-1 @min-[620px]/home:gap-4 @min-[1000px]/home:gap-5">
          {cards.map((c) => {
            const st = status[c.key]
            return (
              <li key={c.key} className="min-h-0">
                <Link
                  to={st.to}
                  aria-current={st.current ? 'step' : undefined}
                  className={`flex h-full items-stretch gap-2 overflow-hidden rounded-2xl p-2.5 text-on-accent shadow-soft ${c.bg} ${press} ${st.current ? 'ring-3 ring-highlight ring-offset-2 ring-offset-surface-muted' : ''} @min-[620px]/home:gap-4 @min-[620px]/home:rounded-[1.25rem] @min-[620px]/home:p-4`}
                >
                  {/* Illustration column (about 40%) */}
                  <span className="relative w-[38%] shrink-0 [container-type:size] @min-[620px]/home:w-[40%]">
                    <span aria-hidden="true" className="absolute top-1/2 left-1/2 size-[min(100cqmin,14rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/12" />
                    <img
                      src={c.img}
                      alt=""
                      width={320}
                      height={320}
                      decoding="async"
                      className="absolute inset-0 m-auto size-[min(108cqmin,15rem)] object-contain drop-shadow-[0_2px_6px_rgb(0_0_0/0.18)]"
                    />
                  </span>
                  {/* Text column (about 60%): one left-aligned group */}
                  <span className="flex min-w-0 flex-1 flex-col justify-center gap-[clamp(0.15rem,0.6dvh,0.4rem)]">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[clamp(0.68rem,1.5dvh,0.8rem)] font-bold tracking-[0.14em] uppercase opacity-90 @min-[620px]/home:text-[clamp(0.75rem,1.8dvh,0.9rem)]">Step {c.step}</span>
                      {st.badge && (
                        <span className={`${chip} ${st.done ? 'bg-white/20 text-on-accent' : 'bg-highlight text-forest'}`}>
                          {st.done && <CheckCircle2 className="size-3" aria-hidden="true" />}
                          {st.badge}
                        </span>
                      )}
                    </span>
                    <span className="block text-[clamp(1.35rem,min(4.4dvh,8cqi),2rem)] leading-none font-extrabold tracking-tight @min-[620px]/home:text-[clamp(1.9rem,min(6.4dvh,3.8cqi),2.75rem)]">
                      {c.title}
                    </span>
                    <span className="block text-[clamp(0.85rem,min(2.2dvh,4.2cqi),1.1rem)] leading-tight opacity-95 @min-[620px]/home:text-[clamp(1rem,min(2.9dvh,1.8cqi),1.25rem)]">
                      {c.detail}
                    </span>
                    {c.key === 'learn' ? (
                      <span className="flex max-w-64 items-center gap-2 [@media(max-height:540px)]:hidden [@media(max-height:600px)]:max-[619px]:hidden [@media(max-height:760px)]:@min-[480px]/home:@max-[619px]/home:hidden">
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
                        <span className="tabular text-[clamp(0.7rem,1.6dvh,0.9rem)] font-semibold whitespace-nowrap">
                          {done}/{modules.length} modules
                        </span>
                      </span>
                    ) : (
                      <span className="text-[clamp(0.7rem,1.6dvh,0.9rem)] font-semibold opacity-90 [@media(max-height:540px)]:hidden [@media(max-height:600px)]:max-[619px]:hidden [@media(max-height:760px)]:@min-[480px]/home:@max-[619px]/home:hidden">10-question knowledge check</span>
                    )}
                    <span
                      className={`mt-[clamp(0rem,calc(1.2dvh-0.4rem),0.6rem)] inline-flex min-h-11 items-center justify-center gap-2 max-w-full self-start rounded-full px-4 text-[clamp(0.85rem,1.9dvh,1rem)] font-bold whitespace-nowrap shadow-soft @min-[620px]/home:min-h-12 @min-[620px]/home:px-5 @min-[620px]/home:text-[clamp(0.95rem,min(2.2dvh,1.75cqi),1.125rem)] @min-[1000px]/home:min-w-[13.5rem] @min-[1000px]/home:px-6 ${c.key === 'learn' ? 'bg-highlight text-forest' : 'bg-[#fbf7ee] text-forest'}`}
                    >
                      <span className="@max-[339px]/home:hidden">{st.cta}</span>
                      <span className="hidden @max-[339px]/home:inline">{st.short}</span>
                      <ArrowRight className="size-[1.1em]" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>
      )}

      <section id="apply" aria-labelledby="apply-title" className={`flex min-h-0 flex-1 scroll-mt-24 flex-col ${collapsed ? '' : '@min-[620px]/home:max-h-[15rem] @min-[900px]/home:max-h-[10.5rem] @min-[900px]/home:flex-[0.75]'}`}>
        <div className="mb-1.5 flex shrink-0 flex-wrap items-center gap-x-2.5 gap-y-0.5 @min-[620px]/home:mb-3 @min-[620px]/home:gap-x-4">
          <Wrench className="size-[clamp(1.3rem,3.2dvh,2.2rem)] shrink-0 text-apply" aria-hidden="true" />
          <span className="text-[clamp(0.72rem,1.7dvh,0.95rem)] font-extrabold tracking-[0.12em] text-ink uppercase">Step 3</span>
          <h2 id="apply-title" className="text-[clamp(1.3rem,3.6dvh,2.3rem)] leading-tight font-extrabold text-ink @min-[620px]/home:text-[clamp(1.6rem,min(5dvh,3cqi),2.4rem)]">
            Apply
          </h2>
          <span className="hidden h-7 w-px bg-line @min-[620px]/home:block" aria-hidden="true" />
          <p className="text-[clamp(0.8rem,1.9dvh,1.1rem)] text-ink-muted @min-[620px]/home:text-[clamp(1rem,min(2.6dvh,1.7cqi),1.3rem)]">
            Put learning into practice.
          </p>
        </div>
        <ul className={`grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2 @min-[620px]/home:gap-3 @min-[1000px]/home:gap-4 ${collapsed ? '' : '@min-[900px]/home:grid-cols-4 @min-[900px]/home:grid-rows-1'}`}>
          {pillars.map((area) => {
            const t = areaTone[area.id]
            return (
              // Open steps: on phones a small icon beside the title with the tagline across the card;
              // wider screens put a large icon left, text, and an arrow right.
              <li key={area.id} className="relative min-h-0">
                <PillarInfoButton title={area.title} about={area.about} toneText={t.text} />
                {collapsed ? (
                  // Steps folded away: the tools take the freed space with a larger icon and type.
                  <Link
                    to={`/apply/${area.id}`}
                    className={`flex h-full flex-col justify-center gap-[clamp(0.3rem,1.2dvh,0.9rem)] overflow-hidden rounded-2xl p-3 ${t.soft} ${press} @min-[620px]/home:flex-row @min-[620px]/home:items-center @min-[620px]/home:justify-start @min-[620px]/home:gap-[clamp(1rem,2.4cqi,2rem)] @min-[620px]/home:rounded-[1.5rem] @min-[620px]/home:p-[clamp(0.75rem,min(2.6cqi,3dvh),2.25rem)]`}
                  >
                    <img src={pillarArt[area.id]} alt="" width={240} height={240} decoding="async" className="size-[clamp(2.25rem,min(11dvh,22cqi),7rem)] @min-[620px]/home:size-[clamp(2.75rem,min(15dvh,15cqi),10rem)] shrink-0 object-contain" />
                    <span className="flex min-w-0 flex-col gap-[clamp(0.15rem,0.8dvh,0.6rem)]">
                      <span className={`flex items-center gap-2 pr-6 text-[clamp(1.15rem,min(3.6dvh,6cqi),2.25rem)] leading-tight font-extrabold ${t.text} @min-[620px]/home:text-[clamp(1.4rem,min(5.2dvh,3.4cqi),2.6rem)]`}>
                        {area.title}
                        <ArrowRight className="size-[0.8em] shrink-0" aria-hidden="true" />
                      </span>
                      <span className="text-[clamp(0.85rem,min(2.3dvh,4cqi),1.3rem)] leading-snug font-semibold text-ink @min-[620px]/home:text-[clamp(1rem,min(3dvh,1.9cqi),1.4rem)]">{area.tagline}</span>
                    </span>
                  </Link>
                ) : (
                <Link
                  to={`/apply/${area.id}`}
                  className={`grid h-full grid-cols-[auto_minmax(0,1fr)] content-center items-center gap-x-2 gap-y-0.5 overflow-hidden rounded-2xl p-2.5 [@media(max-height:600px)]:py-1 ${t.soft} ${press} @min-[620px]/home:grid-cols-[auto_minmax(0,1fr)_auto] @min-[620px]/home:gap-x-3 @min-[620px]/home:gap-y-0 @min-[620px]/home:rounded-[1.25rem] @min-[620px]/home:p-4`}
                >
                  <img src={pillarArt[area.id]} alt="" width={240} height={240} decoding="async" className="size-[clamp(1.4rem,min(4.2dvh,8.5cqi),2.4rem)] @min-[620px]/home:row-span-2 @min-[620px]/home:size-[clamp(3rem,min(8.5dvh,5.2cqi),4.5rem)] shrink-0 object-contain" />
                  <span className={`min-w-0 self-center pr-7 text-[clamp(1rem,min(2.6dvh,5cqi),1.35rem)] leading-tight font-bold ${t.text} @min-[620px]/home:self-end @min-[620px]/home:pr-3 @min-[620px]/home:text-[clamp(1.15rem,min(3.4dvh,2.2cqi),1.5rem)]`}>
                    {area.title}
                  </span>
                  <span className="col-span-2 min-w-0 self-start text-[clamp(0.8rem,min(2dvh,3.9cqi),1rem)] leading-tight text-ink @min-[620px]/home:col-span-1 @min-[620px]/home:col-start-2 @min-[620px]/home:pr-3 @min-[620px]/home:text-[clamp(0.875rem,min(2.3dvh,1.45cqi),1rem)]">
                    {area.tagline}
                  </span>
                  <ArrowRight className={`hidden size-5 shrink-0 ${t.text} @min-[620px]/home:col-start-3 @min-[620px]/home:row-span-2 @min-[620px]/home:row-start-1 @min-[620px]/home:block`} aria-hidden="true" />
                </Link>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <nav aria-label="More" className="flex shrink-0 flex-wrap gap-x-5 text-sm [@media(max-height:780px)]:max-[619px]:hidden">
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
