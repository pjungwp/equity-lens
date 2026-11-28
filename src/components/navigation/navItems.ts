import { BookOpen, ClipboardCheck, Home, Info, Library, Settings, Wrench, type LucideIcon } from 'lucide-react'

export type NavItem = { to: string; label: string; icon: LucideIcon }

/** Primary destinations: shown in the mobile bottom bar and the desktop sidebar. */
export const primaryNav: NavItem[] = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/assess', label: 'Assess', icon: ClipboardCheck },
  { to: '/apply', label: 'Apply', icon: Wrench },
  { to: '/evidence', label: 'Evidence', icon: Library },
]

/** Secondary destinations: sidebar on desktop, top bar on mobile. */
export const secondaryNav: NavItem[] = [
  { to: '/about', label: 'About', icon: Info },
  { to: '/settings', label: 'Settings', icon: Settings },
]
