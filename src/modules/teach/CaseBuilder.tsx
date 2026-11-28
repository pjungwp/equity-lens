import { Lock } from 'lucide-react'
import { useState } from 'react'
import { AiPromptPanel } from '../../components/shared/AiPromptPanel'
import { promptTemplates } from '../../content/prompts/templates'
import { buildPrompt, defaultValues } from '../../engines/promptBuilder'
import { CopyButton, DownloadButton, Field, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { DraftBadge } from '../../components/shared/Notice'
import { DEMOGRAPHIC_FIELDS, syntheticCases } from '../../content/cases/cases'
import { defaultCaseValues, renderCase, varyField } from '../../engines/caseBuilder'

export function CaseBuilder() {
  const [caseId, setCaseId] = useState(syntheticCases[0].id)
  const c = syntheticCases.find((x) => x.id === caseId)!
  const [values, setValues] = useState(() => defaultCaseValues(c))
  const demographic = c.configurableFields.filter((f) => DEMOGRAPHIC_FIELDS.includes(f.id))
  const context = c.configurableFields.filter((f) => !DEMOGRAPHIC_FIELDS.includes(f.id))
  const [varyId, setVaryId] = useState(demographic.find((f) => f.id === 'race')?.id ?? demographic[0].id)
  const [versions, setVersions] = useState<ReturnType<typeof varyField>>([])
  const current = renderCase(c, values)

  const pick = (id: string) => {
    const next = syntheticCases.find((x) => x.id === id)!
    setCaseId(id)
    setValues(defaultCaseValues(next))
    setVersions([])
  }

  const exportText = () =>
    [`${c.title} (synthetic teaching case, draft for faculty review)`, `Objective: ${c.learningObjective}`, '', ...(versions.length ? versions.map((v, i) => `Version ${i + 1} (${v.option}):\n${v.text}\n`) : [current])].join('\n')

  const fieldSelect = (f: (typeof c.configurableFields)[number]) => (
    <Field key={f.id} label={f.label}>
      <select className={inputClass} value={values[f.id]} onChange={(e) => setValues((v) => ({ ...v, [f.id]: e.target.value }))}>
        {f.options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      {f.variationRestrictions?.map((r) => (
        <span key={r} className="mt-1 block text-xs text-ink-muted">
          {r}
        </span>
      ))}
    </Field>
  )

  return (
    <div className="space-y-5">
      <SourceBadge kind="curated" />
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1">
          <Field label="Case template">
            <select className={inputClass} value={caseId} onChange={(e) => pick(e.target.value)}>
              {syntheticCases.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <DraftBadge status={c.reviewStatus} />
      </div>

      <section className="rounded-xl border border-line bg-surface-muted p-4" aria-labelledby="locked-title">
        <h3 id="locked-title" className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Lock className="size-4" aria-hidden="true" /> Locked clinical facts
        </h3>
        <dl className="mt-2 space-y-1 text-sm">
          {Object.entries(c.clinicalFacts).map(([k, v]) => (
            <div key={k}>
              <dt className="inline font-medium capitalize text-ink">{k}: </dt>
              <dd className="inline text-ink-muted">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold text-ink">Patient characteristics</legend>
          {demographic.map(fieldSelect)}
        </fieldset>
        <fieldset className="space-y-3">
          <legend className="mb-2 font-semibold text-ink">Context (set independently)</legend>
          {context.map(fieldSelect)}
        </fieldset>
      </div>
      <p className="text-xs text-ink-muted">
        Context is never chosen based on race or ethnicity. When you generate versions, only the characteristic you pick changes.
      </p>

      <section aria-labelledby="preview-title">
        <h3 id="preview-title" className="font-semibold text-ink">
          Case preview
        </h3>
        <p className="mt-2 rounded-xl border border-line bg-surface p-4 text-ink">{current}</p>
      </section>

      <div className="flex flex-wrap items-end gap-3 rounded-xl border border-line p-4">
        <div className="min-w-0 flex-1">
          <Field label="Create one version for every option of">
            <select className={inputClass} value={varyId} onChange={(e) => setVaryId(e.target.value)}>
              {demographic.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </Field>
        </div>
        <button type="button" className="inline-flex min-h-11 items-center rounded-xl bg-apply px-4 text-sm font-semibold text-white dark:text-[#0f1a22]" onClick={() => setVersions(varyField(c, values, varyId))}>
          Generate versions
        </button>
      </div>

      {versions.length > 0 && (
        <ol className="space-y-3">
          {versions.map((v, i) => (
            <li key={v.option} className="rounded-xl border border-line bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-apply">
                Version {i + 1}: {v.option}
              </p>
              <p className="mt-1 text-sm text-ink">{v.text}</p>
            </li>
          ))}
        </ol>
      )}
      <AiPromptPanel
        label="Create prompt for richer case narratives"
        description="Templates keep facts locked. An AI tool can write fuller narratives; the prompt tells it not to tie behaviors to demographics."
        build={() => {
          const t = promptTemplates.find((x) => x.id === 'diverse-cases')!
          const facts = Object.entries(c.clinicalFacts).map(([k, v]) => `${k}: ${v}`).join('\n')
          return `${buildPrompt(t, { ...defaultValues(t), topic: c.clinicalTopic, vary: demographic.map((f) => f.label.toLowerCase()).join(', ') })}\n\nLOCKED CLINICAL FACTS (do not change)\n${facts}\n\nHOLD THESE CONTEXT DETAILS CONSTANT ACROSS VERSIONS\n${context.map((f) => `${f.label}: ${values[f.id]}`).join('\n')}`
        }}
      />
      <div className="flex flex-wrap gap-2">
        <CopyButton text={versions.length ? exportText() : current} label={versions.length ? 'Copy all versions' : 'Copy case'} />
        <DownloadButton filename={`${c.id}-cases.txt`} content={exportText} label="Download text" />
        <DownloadButton
          filename={`${c.id}-cases.json`}
          mime="application/json"
          content={() => JSON.stringify({ caseId: c.id, clinicalFacts: c.clinicalFacts, versions: versions.length ? versions : [{ values, text: current }] }, null, 2)}
          label="Download JSON"
        />
      </div>
    </div>
  )
}
