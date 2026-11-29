import { BookOpen, Brain, ClipboardCheck, GraduationCap, HelpCircle, Landmark, MessagesSquare, Wrench, type LucideIcon } from 'lucide-react'
import type { ToolArea } from './curriculum'

export const stages = [
  { id: 'learn', to: '/learn', label: 'Learn', detail: '5 modules', icon: BookOpen, tone: 'text-learn bg-learn-soft' },
  { id: 'assess', to: '/assess', label: 'Assess', detail: 'Knowledge check', icon: ClipboardCheck, tone: 'text-assess bg-assess-soft' },
  { id: 'apply', to: '/apply', label: 'Apply', detail: 'Practical tools', icon: Wrench, tone: 'text-apply bg-apply-soft' },
] as const

export const toolIcons: Record<ToolArea['id'], LucideIcon> = {
  question: HelpCircle,
  reflect: Brain,
  connect: MessagesSquare,
  teach: GraduationCap,
  governance: Landmark,
}

/** The four pillars from the article. Governance is an additional tool, not a pillar. */
export const pillarIds = ['question', 'reflect', 'connect', 'teach'] as const

/** One color per pillar (literal class names so Tailwind generates them). */
export const areaTone: Record<ToolArea['id'], { soft: string; text: string; solid: string; border: string }> = {
  question: { soft: 'bg-learn-soft', text: 'text-learn', solid: 'bg-learn', border: 'hover:border-learn' },
  reflect: { soft: 'bg-assess-soft', text: 'text-assess', solid: 'bg-assess', border: 'hover:border-assess' },
  connect: { soft: 'bg-apply-soft', text: 'text-apply', solid: 'bg-apply', border: 'hover:border-apply' },
  teach: { soft: 'bg-teach-soft', text: 'text-teach', solid: 'bg-teach', border: 'hover:border-teach' },
  governance: { soft: 'bg-brand-soft', text: 'text-ink', solid: 'bg-ink', border: 'hover:border-ink-muted' },
}
