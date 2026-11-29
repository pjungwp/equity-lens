import { Info } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'

/**
 * (i) button in the corner of a pillar card. Shows one short paragraph about the pillar:
 * on hover with a mouse, on keyboard focus, and on tap. Escape or a tap elsewhere closes it.
 */
export function PillarInfoButton({ title, about, toneText }: { title: string; about: string; toneText: string }) {
  const [hover, setHover] = useState(false)
  const [pinned, setPinned] = useState(false)
  const [focused, setFocused] = useState(false)
  const open = hover || pinned || focused
  const id = useId()
  const wrap = useRef<HTMLSpanElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const pop = useRef<HTMLSpanElement>(null)
  // A short delay lets the mouse cross from the (i) to the popup without it closing.
  const leaveTimer = useRef<number | undefined>(undefined)
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(leaveTimer.current)
    setHover(true)
  }
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    leaveTimer.current = window.setTimeout(() => setHover(false), 150)
  }
  const [pos, setPos] = useState<{
    top: number
    left: number
    width: number
    above: boolean
    maxHeight: number
  } | null>(null)

  // Fixed position under the button, kept inside the viewport (left-column cards on phones sit near the edge).
  useLayoutEffect(() => {
    if (!open || !btn.current) return setPos(null)
    const r = btn.current.getBoundingClientRect()
    const vw = document.documentElement.clientWidth
    const width = Math.min(288, vw - 24)
    const left = Math.max(12, Math.min(r.right - width, vw - width - 12))
    const below = r.bottom + 4
    // Open on whichever side has more room; the popup scrolls if it is still too tall.
    const above = window.innerHeight - below < r.top
    const maxHeight = (above ? r.top - 4 : window.innerHeight - below) - 8
    setPos({ top: above ? r.top - 4 : below, left, width, above, maxHeight })
  }, [open])

  useEffect(() => {
    if (!open) return
    const close = () => {
      setPinned(false)
      setHover(false)
      setFocused(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (!wrap.current?.contains(t) && !pop.current?.contains(t)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <span
      ref={wrap}
      className="absolute top-0 right-0 z-10"
      onPointerEnter={enter}
      onPointerLeave={leave}
    >
      <button
        ref={btn}
        type="button"
        aria-label={`About ${title}`}
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onClick={() => setPinned((p) => !p)}
        onFocus={(e) => setFocused(e.currentTarget.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
        className="grid size-10 place-items-center rounded-full text-ink-muted transition-colors hover:text-ink"
      >
        <Info className="size-[1.15rem]" aria-hidden="true" />
      </button>
      {open &&
        pos &&
        createPortal(
          <span
            ref={pop}
            id={id}
            role="tooltip"
            onPointerEnter={enter}
            onPointerLeave={leave}
            style={{ top: pos.top, left: pos.left, width: pos.width, maxHeight: pos.maxHeight }}
            className={`fixed z-40 block overflow-y-auto rounded-xl ${pos.above ? '-translate-y-full' : ''} border border-line bg-surface-raised p-3 text-left text-sm leading-snug text-ink shadow-lg`}
          >
            <span className={`mb-1 block font-bold ${toneText}`}>{title}</span>
            {about}
          </span>,
          document.body,
        )}
    </span>
  )
}
