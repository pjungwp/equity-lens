import { describe, expect, it } from 'vitest'
import { accuracyForShare, measurementOutcome, proxyOutcome, representationOutcome } from '../../src/engines/simulationEngine'

describe('representation model', () => {
  it('increases accuracy with representation and stays within bounds', () => {
    expect(accuracyForShare(0)).toBeCloseTo(0.55)
    expect(accuracyForShare(0.5)).toBeGreaterThan(accuracyForShare(0.1))
    expect(accuracyForShare(1)).toBeLessThan(1)
    expect(accuracyForShare(-1)).toBe(accuracyForShare(0))
  })
  it('gives equal accuracy when groups are balanced', () => {
    const r = representationOutcome(0.5)
    expect(r.accuracyA).toBeCloseTo(r.accuracyB)
  })
})

describe('measurement bias model', () => {
  const base = { alarmThreshold: 92, trueHypoxemia: 88 }
  it('treats groups identically with no bias', () => {
    const r = measurementOutcome({ ...base, biasB: 0 })
    expect(r.a).toEqual(r.b)
  })
  it('misses more true lows as the overestimate grows', () => {
    const lo = measurementOutcome({ ...base, biasB: 1 }).b.missRate
    const hi = measurementOutcome({ ...base, biasB: 4 }).b.missRate
    expect(hi).toBeGreaterThan(lo)
    expect(measurementOutcome({ ...base, biasB: 4 }).a.trulyLow).toBe(measurementOutcome({ ...base, biasB: 4 }).b.trulyLow)
  })
})

describe('hidden proxy model', () => {
  it('reproduces the build plan example: 55% spending gives 80 vs 44', () => {
    const r = proxyOutcome({ need: 80, relativeSpendingB: 0.55, target: 'expenditure' })
    expect([r.scoreA, r.scoreB, r.scoreDifference, r.needDifference]).toEqual([80, 44, 36, 0])
  })
  it('removes the gap when ranking by need', () => {
    expect(proxyOutcome({ need: 80, relativeSpendingB: 0.3, target: 'need' }).scoreDifference).toBe(0)
  })
})
