import { z } from 'zod'
import { EvidenceReferenceSchema, type EvidenceReference } from '../types/schemas'
import referencesJson from './references/references.json'

/** Validated at load: a malformed content file fails loudly in development and tests. */
export const references = z.array(EvidenceReferenceSchema).parse(referencesJson)

const byId = new Map(references.map((r) => [r.id, r]))
export function getReference(id: string): EvidenceReference | undefined {
  return byId.get(id)
}

export function shortCitation(r: EvidenceReference): string {
  const first = r.authors[0].split(',')[0]
  const etal = r.authors.length > 1 || r.authors[0].includes('et al') ? ' et al.' : ''
  return `${first}${r.authors.length === 2 && !r.authors[1].includes('et al') ? ` & ${r.authors[1].split(',')[0]}` : etal}, ${r.year}`
}

export * from './curriculum'
export { lectures, getLecture } from './lectures'
export { questions, getQuestion, questionsForModule } from './questions'
