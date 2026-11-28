/**
 * Deterministic, illustrative models used by the lecture demos and the Bias Lab.
 * They teach mechanisms. They are NOT fitted to, or predictive of, real clinical data.
 */

/** Model accuracy for a group as a function of its share of the training data (0–1). */
export function accuracyForShare(share: number): number {
  const s = clamp(share, 0, 1)
  return 0.55 + 0.37 * (1 - Math.exp(-s / 0.12))
}

export function representationOutcome(shareB: number) {
  const b = clamp(shareB, 0, 1)
  return {
    shareA: 1 - b,
    shareB: b,
    accuracyA: accuracyForShare(1 - b),
    accuracyB: accuracyForShare(b),
  }
}

/** Small deterministic pseudo-random generator (mulberry32) so simulations are reproducible. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export type MeasurementParams = {
  /** Systematic overestimate (percentage points) of the device in group B. Group A has none. */
  biasB: number
  /** Device reading at or above which no low-oxygen alarm is raised. */
  alarmThreshold: number
  /** True saturation below which a patient is truly hypoxemic. */
  trueHypoxemia: number
  patientsPerGroup?: number
}

export type MeasurementGroupResult = { trulyLow: number; missed: number; missRate: number }

/**
 * Each group has the same distribution of true saturation (uniform 80–100%) and the same
 * random device noise (±2 points). Group B readings are shifted up by `biasB`.
 * "Missed" = truly hypoxemic but the reading did not trigger the alarm.
 */
export function measurementOutcome(p: MeasurementParams): { a: MeasurementGroupResult; b: MeasurementGroupResult } {
  const n = p.patientsPerGroup ?? 2000
  const run = (bias: number): MeasurementGroupResult => {
    const rand = seededRandom(42)
    let low = 0
    let missed = 0
    for (let i = 0; i < n; i++) {
      const truth = 80 + (20 * i) / (n - 1)
      const reading = truth + bias + (rand() * 4 - 2)
      if (truth < p.trueHypoxemia) {
        low++
        if (reading >= p.alarmThreshold) missed++
      }
    }
    return { trulyLow: low, missed, missRate: low ? missed / low : 0 }
  }
  return { a: run(0), b: run(p.biasB) }
}

export type ProxyParams = {
  /** Clinical need, identical in both populations (0–100). */
  need: number
  /** Population B healthcare spending relative to A (0–1), due to unequal access. */
  relativeSpendingB: number
  target: 'expenditure' | 'need'
}

/** Priority scores (0–100) when an algorithm ranks by spending versus by need. */
export function proxyOutcome(p: ProxyParams) {
  const need = clamp(p.need, 0, 100)
  const rel = clamp(p.relativeSpendingB, 0, 1)
  const scoreA = need
  const scoreB = p.target === 'expenditure' ? Math.round(need * rel) : need
  return { needA: need, needB: need, scoreA, scoreB, needDifference: 0, scoreDifference: scoreA - scoreB }
}

function clamp(x: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, x))
}
