import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

/** Small disclosure popover anchored to a header button. Escape or an outside click closes it. */
export function Popover({
  label,
  icon,
  children,
  className = '',
}: {
  label: string
  icon: ReactNode
  children: (close: () => void) => ReactNode
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])
  return (
    <div ref={wrap} className={`relative ${className}`}>
      <button
        ref={btn}
        type="button"
        aria-label={label}
        title={label}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={headerBtn}
      >
        {icon}
      </button>
      {open && (
        <div
          id={id}
          className="absolute right-0 top-full z-40 mt-2 w-[min(18rem,calc(100vw-1.5rem))] animate-fade rounded-(--radius-card) border border-line bg-surface-raised p-3 text-ink shadow-lift"
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  )
}

export const headerBtn =
  'grid size-11 shrink-0 place-items-center rounded-lg text-header-ink transition-colors hover:bg-white/10 aria-expanded:bg-white/15 focus-visible:outline-highlight'
