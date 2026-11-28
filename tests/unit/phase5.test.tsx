import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { renderAt, setupBrowser } from './helpers'
import { diffWords } from '../../src/engines/textDiff'
import { summarizeChecklist } from '../../src/modules/governance/Checklist'
import { metrics } from '../../src/modules/governance/SubgroupGuide'
import { adoptionChecklist } from '../../src/content/toolkit/governance'

describe('textDiff', () => {
  it('marks removed and added words and keeps shared words', async () => {
    const { parts } = diffWords('the patient is anxious', 'the patient is calm')
    expect(parts.filter((p) => p.kind === 'removed').map((p) => p.text.trim())).toContain('anxious')
    expect(parts.filter((p) => p.kind === 'added').map((p) => p.text.trim())).toContain('calm')
    expect(parts.some((p) => p.kind === 'same' && p.text.includes('patient'))).toBe(true)
  })
  it('identical texts have no changes', async () => {
    const { parts } = diffWords('same text', 'same text')
    expect(parts.every((p) => p.kind === 'same')).toBe(true)
  })
})

describe('governance helpers', () => {
  it('summarizes checklist answers without a score', async () => {
    const first = adoptionChecklist[0].items
    const s = summarizeChecklist(adoptionChecklist, { [first[0].id]: 'yes', [first[1].id]: 'no' })
    const total = adoptionChecklist.flatMap((x) => x.items).length
    expect(s).toEqual({ documented: 1, gaps: 1, unknown: 0, unanswered: total - 2 })
  })
  it('computes subgroup metrics and handles empty denominators', async () => {
    const m = metrics({ tp: 80, fp: 20, fn: 20, tn: 380 })
    expect(m.sensitivity).toBeCloseTo(0.8)
    expect(m.ppv).toBeCloseTo(0.8)
    expect(metrics({ tp: 0, fp: 0, fn: 0, tn: 0 }).sensitivity).toBeNull()
  })
})

describe('AI prompt buttons', () => {
  beforeEach(setupBrowser)
  it('creates a copy-ready prompt field on demand and calls no network', async () => {
    await renderAt('/apply/reflect/reflection')
    expect(screen.queryByRole('textbox', { name: /Copy this into/ })).toBeNull()
    await userEvent.click(screen.getAllByRole('button', { name: /^Create prompt/i })[0])
    const box = screen.getByRole('textbox', { name: /Copy this into/ }) as HTMLTextAreaElement
    expect(box.readOnly).toBe(true)
    expect(box.value.length).toBeGreaterThan(50)
  })
})
