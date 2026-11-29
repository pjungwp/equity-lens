import { BookOpen, ClipboardCheck, FileText, Info, Library, Settings, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react'

/** `match`: path prefix that marks the item active, when `to` is an in-page anchor. */
export type NavItem = { to: string; label: string; icon: LucideIcon; match?: string }

/** The three primary sections. One navigation system: the universal header. */
export const primaryNav: NavItem[] = [
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/assess', label: 'Assess', icon: ClipboardCheck },
  { to: '/#apply', label: 'Apply', icon: Wrench, match: '/apply' },
]

/** Secondary destinations, in the header's More menu. */
export const secondaryNav: NavItem[] = [
  { to: '/evidence', label: 'References', icon: Library },
  { to: '/article', label: 'Article', icon: FileText },
  { to: '/about', label: 'About', icon: Info },
  { to: '/about#privacy', label: 'Privacy', icon: ShieldCheck },
  { to: '/settings', label: 'Settings', icon: Settings },
]
