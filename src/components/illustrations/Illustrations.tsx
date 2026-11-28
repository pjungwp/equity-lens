/**
 * Original illustrations for Equity Lens. Flat, humanist shapes in the brand palette.
 * Colours come from CSS variables so they adapt to light and dark themes.
 * All are decorative (aria-hidden); meaning is always carried by nearby text.
 */
import type { ReactNode } from 'react'

const c = {
  bg: 'var(--el-ill-bg)',
  deep: 'var(--el-ill-deep)',
  mid: 'var(--el-ill-mid)',
  warm: 'var(--el-ill-warm)',
  sun: 'var(--el-ill-sun)',
  paper: 'var(--el-ill-paper)',
}
// A range of skin tones, used across the illustrations.
const skin = ['#5b3a29', '#8d5a3b', '#c68b62', '#e8bf9a']

function Frame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

function Person({ x, y, s = 1, tone, body }: { x: number; y: number; s?: number; tone: string; body: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-16 34 C-16 16 16 16 16 34 Z" fill={body} />
      <circle cx="0" cy="6" r="9" fill={tone} />
    </g>
  )
}

/** Question: a lens held over a chart note, examining an assumption. */
export function QuestionArt({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <rect x="6" y="8" width="148" height="104" rx="22" fill={c.bg} />
      <rect x="22" y="26" width="64" height="76" rx="8" fill={c.paper} />
      <rect x="31" y="38" width="40" height="5" rx="2.5" fill={c.mid} opacity=".75" />
      <rect x="31" y="50" width="46" height="5" rx="2.5" fill={c.deep} opacity=".25" />
      <rect x="31" y="62" width="30" height="5" rx="2.5" fill={c.warm} />
      <rect x="31" y="74" width="42" height="5" rx="2.5" fill={c.deep} opacity=".25" />
      <circle cx="96" cy="62" r="24" fill={c.sun} opacity=".55" stroke={c.deep} strokeWidth="6" />
      <path d="M113 79 L136 100" stroke={c.deep} strokeWidth="9" strokeLinecap="round" />
      <path d="M89 55 q7-9 14 0 q2 6-7 9 v4" fill="none" stroke={c.warm} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="96" cy="75" r="2.8" fill={c.warm} />
    </Frame>
  )
}

/** Reflect: a person facing their own reflection, two halves of one circle. */
export function ReflectArt({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <rect x="6" y="8" width="148" height="104" rx="22" fill={c.bg} />
      <path d="M80 20 a40 40 0 0 0 0 80 Z" fill={c.mid} />
      <path d="M80 20 a40 40 0 0 1 0 80 Z" fill={c.sun} />
      <path d="M64 46 q-8 4-6 14 l-5 6 h6 q0 10 9 10 v10 h10 V34 q-8 0-14 12Z" fill={skin[1]} />
      <path d="M96 46 q8 4 6 14 l5 6 h-6 q0 10-9 10 v10 H82 V34 q8 0 14 12Z" fill={skin[1]} opacity=".55" />
      <circle cx="122" cy="32" r="6" fill={c.warm} />
      <circle cx="36" cy="92" r="4" fill={c.deep} opacity=".5" />
    </Frame>
  )
}

/** Connect: two people, overlapping speech shapes, a shared understanding. */
export function ConnectArt({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <rect x="6" y="8" width="148" height="104" rx="22" fill={c.bg} />
      <path d="M26 22 h52 a10 10 0 0 1 10 10 v18 a10 10 0 0 1-10 10 H44 l-10 9 v-9 h-8 a10 10 0 0 1-10-10 V32 a10 10 0 0 1 10-10Z" fill={c.mid} />
      <path d="M134 34 H86 a10 10 0 0 0-10 10 v16 a10 10 0 0 0 10 10 h30 l10 8 v-8 h8 a10 10 0 0 0 10-10 V44 a10 10 0 0 0-10-10Z" fill={c.warm} opacity=".9" />
      <path d="M76 44 h12 v16 H76 Z" fill={c.sun} />
      <rect x="28" y="34" width="34" height="4" rx="2" fill={c.paper} opacity=".85" />
      <rect x="28" y="43" width="24" height="4" rx="2" fill={c.paper} opacity=".85" />
      <rect x="96" y="46" width="34" height="4" rx="2" fill={c.paper} opacity=".9" />
      <rect x="106" y="55" width="24" height="4" rx="2" fill={c.paper} opacity=".9" />
      <Person x={44} y={76} s={0.9} tone={skin[3]} body={c.deep} />
      <Person x={118} y={78} s={0.85} tone={skin[0]} body={c.mid} />
    </Frame>
  )
}

/** Teach: an open book from which a new shoot grows. */
export function TeachArt({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <rect x="6" y="8" width="148" height="104" rx="22" fill={c.bg} />
      <circle cx="80" cy="44" r="26" fill={c.sun} opacity=".7" />
      <path d="M80 70 C80 52 80 44 80 32" stroke={c.deep} strokeWidth="4" strokeLinecap="round" />
      <path d="M80 50 C68 50 60 42 60 32 C72 32 80 40 80 50Z" fill={c.mid} />
      <path d="M80 42 C92 42 100 34 100 24 C88 24 80 32 80 42Z" fill={c.mid} opacity=".75" />
      <path d="M22 72 Q50 62 80 74 Q110 62 138 72 V100 Q110 90 80 102 Q50 90 22 100 Z" fill={c.paper} />
      <path d="M80 74 V102" stroke={c.deep} strokeWidth="2.5" opacity=".4" />
      <path d="M30 80 Q52 73 72 81" stroke={c.warm} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M30 89 Q50 83 72 90" stroke={c.deep} strokeWidth="3" fill="none" opacity=".3" strokeLinecap="round" />
      <path d="M88 81 Q108 73 130 80" stroke={c.deep} strokeWidth="3" fill="none" opacity=".3" strokeLinecap="round" />
      <path d="M88 90 Q110 83 130 89" stroke={c.mid} strokeWidth="3" fill="none" strokeLinecap="round" />
    </Frame>
  )
}

/** Bias Lab: the same case seen side by side, with a balance between them. */
export function BiasLabArt({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <rect x="6" y="8" width="148" height="104" rx="22" fill={c.bg} />
      <rect x="18" y="22" width="52" height="62" rx="8" fill={c.paper} />
      <rect x="90" y="22" width="52" height="62" rx="8" fill={c.paper} />
      <Person x={44} y={30} s={0.7} tone={skin[3]} body={c.mid} />
      <Person x={116} y={30} s={0.7} tone={skin[0]} body={c.warm} />
      <rect x="27" y="62" width="34" height="4" rx="2" fill={c.deep} opacity=".3" />
      <rect x="27" y="71" width="24" height="4" rx="2" fill={c.deep} opacity=".3" />
      <rect x="99" y="62" width="34" height="4" rx="2" fill={c.deep} opacity=".3" />
      <rect x="99" y="71" width="24" height="4" rx="2" fill={c.warm} />
      <path d="M80 26 V100 M60 100 h40" stroke={c.deep} strokeWidth="4" strokeLinecap="round" />
      <circle cx="80" cy="26" r="5" fill={c.sun} stroke={c.deep} strokeWidth="3" />
    </Frame>
  )
}

/** Governance: a sheltering structure over a checklist. */
export function GovernanceArt({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <rect x="6" y="8" width="148" height="104" rx="22" fill={c.bg} />
      <path d="M30 46 L80 20 L130 46 Z" fill={c.deep} />
      <rect x="38" y="50" width="10" height="44" rx="3" fill={c.mid} />
      <rect x="112" y="50" width="10" height="44" rx="3" fill={c.mid} />
      <rect x="28" y="96" width="104" height="8" rx="4" fill={c.deep} />
      <rect x="56" y="52" width="48" height="40" rx="6" fill={c.paper} />
      <path d="M63 63 l4 4 8-8" stroke={c.mid} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="80" y="61" width="18" height="4" rx="2" fill={c.deep} opacity=".3" />
      <path d="M63 78 l4 4 8-8" stroke={c.warm} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="80" y="76" width="18" height="4" rx="2" fill={c.deep} opacity=".3" />
      <circle cx="80" cy="36" r="5" fill={c.sun} />
    </Frame>
  )
}

/** Home hero: many different people, one lens bringing them into focus. */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" className={className} aria-hidden="true" focusable="false">
      <circle cx="132" cy="96" r="84" fill="#EBD8A7" opacity=".16" />
      <circle cx="132" cy="96" r="58" fill="none" stroke="#EBD8A7" strokeWidth="10" />
      <path d="M174 138 L214 180" stroke="#EBD8A7" strokeWidth="14" strokeLinecap="round" />
      <g transform="translate(104 78)">
        <path d="M-18 40 C-18 20 18 20 18 40 Z" fill="#B75C42" />
        <circle cx="0" cy="8" r="11" fill={skin[0]} />
      </g>
      <g transform="translate(140 70)">
        <path d="M-18 40 C-18 20 18 20 18 40 Z" fill="#24695A" />
        <circle cx="0" cy="8" r="11" fill={skin[2]} />
      </g>
      <g transform="translate(160 100) scale(.8)">
        <path d="M-18 40 C-18 20 18 20 18 40 Z" fill="#FAF5EC" />
        <circle cx="0" cy="8" r="11" fill={skin[1]} />
      </g>
      <g transform="translate(118 108) scale(.75)">
        <path d="M-18 40 C-18 20 18 20 18 40 Z" fill="#EBD8A7" />
        <circle cx="0" cy="8" r="11" fill={skin[3]} />
      </g>
      <circle cx="36" cy="40" r="8" fill="#B75C42" />
      <circle cx="24" cy="150" r="5" fill="#EBD8A7" opacity=".6" />
    </svg>
  )
}

export const areaArt = {
  question: QuestionArt,
  reflect: ReflectArt,
  connect: ConnectArt,
  teach: TeachArt,
  'bias-lab': BiasLabArt,
  governance: GovernanceArt,
} as const
