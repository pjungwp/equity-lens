/**
 * PROVE prompt builder (build plan section 14). Templates are data with {{field}}
 * placeholders; the builder fills them and always appends the universal safeguards.
 * No AI API is called: users copy the prompt to a platform of their choice.
 */

export type PromptField = {
  id: string
  label: string
  type: 'text' | 'textarea' | 'select'
  options?: string[]
  placeholder?: string
  defaultValue?: string
  optional?: boolean
}

export type PromptTemplate = {
  id: string
  pillar: 'question' | 'reflect' | 'connect' | 'teach' | 'governance'
  title: string
  description: string
  fields: PromptField[]
  purpose: string
  role: string
  output: string
  verification: string
  evidence: string
  /** Placeholder for the user's own text, appended at the end when present. */
  inputFieldId?: string
}

export const UNIVERSAL_SAFEGUARDS = [
  'Preserve every established fact; do not add, remove or change clinical details.',
  'Distinguish evidence from speculation, and say when you are uncertain.',
  'Consider alternative explanations before drawing conclusions.',
  'Do not stereotype or make assumptions based on race, ethnicity, gender, age, language, insurance or other demographic characteristics.',
  'Do not invent accomplishments, citations, statistics or translations.',
  'Your output is a draft for human review; flag anything that needs verification.',
]

export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, k: string) => {
    const v = values[k]?.trim()
    return v ? v : `[${k}]`
  })
}

export function defaultValues(t: PromptTemplate): Record<string, string> {
  return Object.fromEntries(t.fields.map((f) => [f.id, f.defaultValue ?? (f.type === 'select' ? (f.options?.[0] ?? '') : '')]))
}

export function buildPrompt(t: PromptTemplate, values: Record<string, string>): string {
  const sections = [
    ['Purpose', fill(t.purpose, values)],
    ['Role', fill(t.role, values)],
    ['Output', fill(t.output, values)],
    ['Verification', fill(t.verification, values)],
    ['Evidence', fill(t.evidence, values)],
  ]
  const body = sections.map(([h, s]) => `${h.toUpperCase()}\n${s}`).join('\n\n')
  const safeguards = `SAFEGUARDS\n${UNIVERSAL_SAFEGUARDS.map((s) => `- ${s}`).join('\n')}`
  const input = t.inputFieldId ? values[t.inputFieldId]?.trim() : ''
  const text = input ? `\n\nTEXT TO REVIEW\n"""\n${input}\n"""` : t.inputFieldId ? '\n\nTEXT TO REVIEW\n"""\n[paste your de-identified text here]\n"""' : ''
  return `${body}\n\n${safeguards}${text}`
}
