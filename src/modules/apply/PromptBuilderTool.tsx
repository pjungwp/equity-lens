import { useMemo, useState } from 'react'
import { Field, CopyButton, DownloadButton, PrivacyReminder, TextArea, btnPrimary, inputClass } from '../../components/shared/Actions'
import { SourceBadge } from '../../components/shared/Controls'
import { buildPrompt, defaultValues, type PromptTemplate } from '../../engines/promptBuilder'

/** Shared PROVE prompt builder used by every pillar. */
export function PromptBuilderTool({ templates, initialValues }: { templates: PromptTemplate[]; initialValues?: Record<string, string> }) {
  const [templateId, setTemplateId] = useState(templates[0].id)
  const template = templates.find((t) => t.id === templateId) ?? templates[0]
  const [values, setValues] = useState<Record<string, string>>(() => ({ ...defaultValues(template), ...initialValues }))
  const prompt = useMemo(() => buildPrompt(template, values), [template, values])

  return (
    <div className="@container">
     <div className="grid gap-6 @min-[760px]:grid-cols-2 @min-[760px]:items-start">
     <div className="min-w-0 space-y-5">
      <SourceBadge kind="rule" />
      <details className="text-sm text-ink-muted">
        <summary className="cursor-pointer font-medium text-ink">About PROVE</summary>
        <p className="mt-1">
          Purpose, Role, Output, Verification, Evidence, plus standard safeguards. Copy the prompt into the AI tool of your
          choice. Equity Lens does not send it anywhere.
        </p>
      </details>
      {templates.length > 1 && (
        <Field label="Template">
          <select
            className={inputClass}
            value={templateId}
            onChange={(e) => {
              const t = templates.find((x) => x.id === e.target.value)!
              setTemplateId(t.id)
              setValues({ ...defaultValues(t), ...initialValues })
            }}
          >
            {templates.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </Field>
      )}
      <p className="text-sm text-ink">{template.description}</p>
      <div className="grid gap-4 @min-[480px]:grid-cols-2 @min-[760px]:grid-cols-1 @min-[1100px]:grid-cols-2">
        {template.fields.map((f) =>
          f.type === 'textarea' ? (
            <div key={f.id} className="@min-[480px]:col-span-2 @min-[760px]:col-span-1 @min-[1100px]:col-span-2">
              <TextArea
                label={f.label}
                value={values[f.id] ?? ''}
                onChange={(v) => setValues((s) => ({ ...s, [f.id]: v }))}
                placeholder={f.placeholder}
                rows={5}
              />
            </div>
          ) : f.type === 'select' ? (
            <Field key={f.id} label={f.label}>
              <select className={inputClass} value={values[f.id] ?? ''} onChange={(e) => setValues((s) => ({ ...s, [f.id]: e.target.value }))}>
                {f.options?.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </Field>
          ) : (
            <Field key={f.id} label={f.label}>
              <input
                className={inputClass}
                value={values[f.id] ?? ''}
                placeholder={f.placeholder}
                onChange={(e) => setValues((s) => ({ ...s, [f.id]: e.target.value }))}
              />
            </Field>
          ),
        )}
      </div>
      {template.inputFieldId && <PrivacyReminder />}
     </div>
     <div className="min-w-0 space-y-4 @min-[760px]:sticky @min-[760px]:top-24">
      <div>
        <h3 className="text-sm font-semibold text-ink">Your prompt</h3>
        <pre className="mt-2 max-h-96 overflow-auto whitespace-pre-wrap rounded-xl border border-line bg-surface-muted p-4 text-sm text-ink">
          {prompt}
        </pre>
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={prompt} label="Copy prompt" className={btnPrimary} />
        <DownloadButton filename={`${template.id}-prompt.txt`} content={prompt} />
      </div>
      <p className="text-xs text-ink-muted">
        When you paste this prompt into an external AI service, the text leaves Equity Lens and is handled under that
        service’s policies. Review every response before using it.
      </p>
     </div>
     </div>
    </div>
  )
}
