import { BookOpen, ClipboardCheck, FlaskConical, HelpCircle, Landmark, MessagesSquare, Brain, GraduationCap, Wrench, type LucideIcon } from 'lucide-react'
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
  'bias-lab': FlaskConical,
  governance: Landmark,
}
