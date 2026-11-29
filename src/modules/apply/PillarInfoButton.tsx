import { Info } from 'lucide-react'
import { lazy, Suspense, useState } from 'react'
import type { ToolArea } from '../../content/curriculum'

const PillarGuide = lazy(() => import('./PillarGuide'))

/** (i) button placed in the corner of a pillar card; opens that pillar's instructions. */
export function PillarInfoButton({ areaId, title, className = '' }: { areaId: ToolArea['id']; title: string; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        aria-label={`How to use ${title}`}
        title={`How to use ${title}`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`absolute top-0 right-0 grid size-11 place-items-center rounded-full text-ink-muted transition-colors hover:text-ink ${className}`}
      >
        <Info className="size-[1.15rem]" aria-hidden="true" />
      </button>
      {open && (
        <Suspense fallback={null}>
          <PillarGuide areaId={areaId} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  )
}
