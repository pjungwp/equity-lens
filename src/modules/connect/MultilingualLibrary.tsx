import { SourceBadge } from '../../components/shared/Controls'
import { multilingualLibrary } from '../../content/toolkit/connectTeach'

export function MultilingualLibrary() {
  const { languages, topics, released } = multilingualLibrary
  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <p className="text-sm text-ink">
        Patient education materials appear here only after clinical and language review. Priority languages: {languages.join(', ')}.
      </p>
      <p className="rounded-xl bg-warn-soft px-4 py-3 text-sm text-warn-ink">
        No translated materials have completed review yet, so none are available to download. Equity Lens does not publish
        machine translations.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(topics).map(([area, list]) => (
          <section key={area} className="rounded-xl border border-line bg-surface p-4">
            <h3 className="font-semibold text-ink">{area}</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {list.map((t) => {
                const n = released.filter((r) => r.topic === t).length
                return (
                  <li key={t} className="flex justify-between gap-2">
                    <span className="text-ink">{t}</span>
                    <span className="text-ink-muted">{n ? `${n} reviewed` : 'Awaiting review'}</span>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
