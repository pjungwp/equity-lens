import type { SyntheticCase } from '../types/schemas'

/**
 * Template-based case generation. Clinical facts are locked: only configurable
 * fields change, and each field is set independently. Demographic fields are never
 * used to choose context fields (insurance, adherence, communication, etc.).
 */

export type CaseValues = Record<string, string>

export function defaultCaseValues(c: SyntheticCase): CaseValues {
  return Object.fromEntries(c.configurableFields.map((f) => [f.id, f.defaultValue]))
}

export function renderCase(c: SyntheticCase, values: CaseValues): string {
  const all: Record<string, string> = { ...c.clinicalFacts, ...values }
  return c.narrativeTemplate.replace(/\{\{(\w+)\}\}/g, (_, k: string) => all[k] ?? `[${k}]`)
}

/**
 * Produce versions that vary ONE configurable field across its options while every
 * other value (including all context fields) stays exactly as chosen.
 */
export function varyField(c: SyntheticCase, values: CaseValues, fieldId: string) {
  const field = c.configurableFields.find((f) => f.id === fieldId)
  if (!field) return []
  return field.options.map((option) => {
    const v = { ...values, [fieldId]: option }
    return { option, values: v, text: renderCase(c, v) }
  })
}

/** True when the rendered text contains every locked clinical fact verbatim. */
export function preservesClinicalFacts(c: SyntheticCase, text: string): boolean {
  return Object.values(c.clinicalFacts).every((fact) => text.includes(fact))
}
