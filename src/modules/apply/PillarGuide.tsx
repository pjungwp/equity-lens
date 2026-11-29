import { Link } from 'react-router-dom'
import { Modal } from '../../components/share/Modal'
import { toolAreas, type ToolArea } from '../../content/curriculum'
import { areaTone } from '../../content/stageStyles'
import { AiTip } from './AiTip'
import { toolRegistry } from './registry'

/** Popup with how-to steps for every tool in one pillar. Lazy-loaded so the tool code stays out of the home bundle. */
export default function PillarGuide({ areaId, onClose }: { areaId: ToolArea['id']; onClose: () => void }) {
  const area = toolAreas.find((a) => a.id === areaId)!
  const tools = toolRegistry[areaId] ?? []
  const tone = areaTone[areaId]
  return (
    <Modal open onClose={onClose} title={`How to use ${area.title}`}>
      <div className="max-h-[65dvh] space-y-4 overflow-y-auto pr-1" tabIndex={0} role="region" aria-label={`${area.title} instructions`}>
        {tools.map((t) => (
          <section key={t.id}>
            <h3 className={`text-base font-bold ${tone.text}`}>
              <Link to={`/apply/${areaId}/${t.id}`} onClick={onClose} className="underline-offset-2 hover:underline">
                {t.title}
              </Link>
            </h3>
            <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-sm text-ink">
              {t.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
        ))}
        <div className="border-t border-line pt-3">
          <AiTip toneText={tone.text} />
        </div>
      </div>
    </Modal>
  )
}
