import { z } from 'zod'
import { EvidenceReferenceSchema } from '../types/schemas'
import referencesJson from './references/references.json'

/** Validated at load: a malformed content file fails loudly in development and tests. */
export const references = z.array(EvidenceReferenceSchema).parse(referencesJson)

export * from './curriculum'
