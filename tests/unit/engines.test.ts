import { describe, expect, it } from 'vitest'
import { languageLexicon } from '../../src/content/lexicons/language'
import { jargonDictionary } from '../../src/content/lexicons/jargon'
import { promptTemplates } from '../../src/content/prompts/templates'
import { syntheticCases } from '../../src/content/cases/cases'
import { scanText, segment } from '../../src/engines/lexiconEngine'
import { analyzeReadability, countSyllables, findJargon } from '../../src/engines/readabilityEngine'
import { UNIVERSAL_SAFEGUARDS, buildPrompt, defaultValues } from '../../src/engines/promptBuilder'
import { defaultCaseValues, preservesClinicalFacts, renderCase, varyField } from '../../src/engines/caseBuilder'
import { crossTabulate, representation, reviewPoints, sampleCollection } from '../../src/engines/narrativeAudit'
import { toCSV } from '../../src/engines/exportEngine'
import { LexiconEntrySchema } from '../../src/types/schemas'

describe('language lexicon engine', () => {
  it('finds the four review points in the build plan example', () => {
    const m = scanText('She is hardworking, quiet, and pleasant. She shows great promise.', languageLexicon)
    expect(m.map((x) => x.text.toLowerCase())).toEqual(['hardworking', 'quiet', 'pleasant', 'great promise'])
  })
  it('respects word boundaries and case', () => {
    expect(scanText('The quietest unpleasantness', languageLexicon)).toHaveLength(0)
    expect(scanText('HARD-WORKING and Hard working', languageLexicon)).toHaveLength(2)
  })
  it('keeps the longest overlapping match', () => {
    const m = scanText('an unreliable historian', languageLexicon)
    expect(m).toHaveLength(1)
    expect(m[0].text).toBe('unreliable historian')
  })
  it('warns about negation and quotations', () => {
    expect(scanText('She is not difficult.', languageLexicon)[0].warnings.join()).toMatch(/negation/)
    expect(scanText('The patient said "I am difficult" today.', languageLexicon)[0].warnings.join()).toMatch(/quotation/)
  })
  it('segments text losslessly', () => {
    const t = 'Pleasant and diligent.'
    expect(segment(t, scanText(t, languageLexicon)).map((s) => s.text).join('')).toBe(t)
  })
  it('has valid lexicon entries with unique ids', () => {
    for (const e of languageLexicon) expect(LexiconEntrySchema.safeParse(e).success).toBe(true)
    expect(new Set(languageLexicon.map((e) => e.id)).size).toBe(languageLexicon.length)
  })
})

describe('readability engine', () => {
  it('counts syllables reasonably', () => {
    expect(countSyllables('cat')).toBe(1)
    expect(countSyllables('doctor')).toBe(2)
    expect(countSyllables('medication')).toBeGreaterThanOrEqual(4)
  })
  it('scores simple text as easier than jargon-heavy text', () => {
    const easy = analyzeReadability('Call us if it hurts. Take one pill a day.')!
    const hard = analyzeReadability('Monitor the incision for erythema, drainage, or dehiscence postoperatively.')!
    expect(easy.fleschKincaidGrade).toBeLessThan(hard.fleschKincaidGrade)
    expect(analyzeReadability('   ')).toBeNull()
  })
  it('finds jargon with plain alternatives', () => {
    const hits = findJargon('Monitor the incision for erythema or dehiscence. Post-op care.', jargonDictionary)
    expect(hits.map((h) => h.term)).toEqual(expect.arrayContaining(['incision', 'erythema', 'dehiscence', 'postoperative']))
  })
})

describe('PROVE prompt builder', () => {
  it('includes every section and all safeguards for every template', () => {
    for (const t of promptTemplates) {
      const p = buildPrompt(t, defaultValues(t))
      for (const h of ['PURPOSE', 'ROLE', 'OUTPUT', 'VERIFICATION', 'EVIDENCE', 'SAFEGUARDS']) expect(p, t.id).toContain(h)
      for (const s of UNIVERSAL_SAFEGUARDS) expect(p).toContain(s)
    }
  })
  it('fills fields and appends user text', () => {
    const t = promptTemplates.find((x) => x.id === 'plain-language')!
    const p = buildPrompt(t, { ...defaultValues(t), grade: '6th grade', text: 'Take with food.' })
    expect(p).toContain('6th grade')
    expect(p).toContain('Take with food.')
  })
  it('has unique template ids', () => {
    expect(new Set(promptTemplates.map((t) => t.id)).size).toBe(promptTemplates.length)
  })
})

describe('case builder', () => {
  it('preserves locked clinical facts in every version', () => {
    for (const c of syntheticCases) {
      const values = defaultCaseValues(c)
      for (const f of c.configurableFields) {
        for (const v of varyField(c, values, f.id)) expect(preservesClinicalFacts(c, v.text), `${c.id}/${f.id}`).toBe(true)
      }
    }
  })
  it('changes only the varied field', () => {
    const c = syntheticCases[0]
    const values = { ...defaultCaseValues(c), insurance: 'Medicaid' }
    const versions = varyField(c, values, 'race')
    expect(versions).toHaveLength(c.configurableFields.find((f) => f.id === 'race')!.options.length)
    for (const v of versions) expect(v.values.insurance).toBe('Medicaid')
    expect(renderCase(c, values)).not.toMatch(/\{\{/)
  })
})

describe('narrative audit', () => {
  const s = sampleCollection()
  it('reproduces the illustrative counts from the build plan', () => {
    expect(representation(s.cases, s.groups).map((r) => r.count)).toEqual([5, 5, 5, 5])
    const tab = crossTabulate(s.cases, s.groups, s.narratives)
    expect(s.groups.map((g) => tab.counts['Missed appointments'][g])).toEqual([3, 0, 0, 0])
    expect(s.groups.map((g) => tab.counts['Active engagement'][g])).toEqual([0, 2, 2, 4])
    expect(tab.percentWithinGroup['Missed appointments']['Group A']).toBe(60)
  })
  it('flags concentrated and absent narratives', () => {
    const pts = reviewPoints(crossTabulate(s.cases, s.groups, s.narratives))
    expect(pts.find((p) => p.narrative === 'Missed appointments')?.kind).toBe('concentrated')
    expect(pts.find((p) => p.narrative === 'Self-advocacy')?.groups).toEqual(['Group A'])
  })
  it('handles empty groups without dividing by zero', () => {
    expect(representation([], ['A'])[0].percent).toBe(0)
    expect(crossTabulate([], ['A'], ['x']).percentWithinGroup.x.A).toBe(0)
  })
})

describe('export', () => {
  it('escapes CSV cells', () => {
    expect(toCSV([['a,b', 'say "hi"', 3]])).toBe('"a,b","say ""hi""",3')
  })
})
