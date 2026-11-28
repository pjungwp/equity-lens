/**
 * Representation and narrative association statistics for a set of manually
 * tagged teaching cases. Deterministic counts only; results are review prompts,
 * not proof of bias.
 */

export type TaggedCase = { id: string; group: string; narratives: string[] }

export type RepresentationRow = { group: string; count: number; percent: number }

export function representation(cases: TaggedCase[], groups: string[]): RepresentationRow[] {
  const total = cases.length
  return groups.map((group) => {
    const count = cases.filter((c) => c.group === group).length
    return { group, count, percent: total ? (count / total) * 100 : 0 }
  })
}

export type CrossTab = {
  groups: string[]
  narratives: string[]
  /** counts[narrative][group] */
  counts: Record<string, Record<string, number>>
  /** share of each group's cases carrying the narrative (0–100) */
  percentWithinGroup: Record<string, Record<string, number>>
}

export function crossTabulate(cases: TaggedCase[], groups: string[], narratives: string[]): CrossTab {
  const counts: CrossTab['counts'] = {}
  const pct: CrossTab['percentWithinGroup'] = {}
  for (const n of narratives) {
    counts[n] = {}
    pct[n] = {}
    for (const g of groups) {
      const inGroup = cases.filter((c) => c.group === g)
      const k = inGroup.filter((c) => c.narratives.includes(n)).length
      counts[n][g] = k
      pct[n][g] = inGroup.length ? (k / inGroup.length) * 100 : 0
    }
  }
  return { groups, narratives, counts, percentWithinGroup: pct }
}

export type ReviewPoint = { narrative: string; kind: 'concentrated' | 'absent'; groups: string[]; detail: string }

/**
 * Flags narratives that appear in only one group (concentrated) and group–narrative
 * combinations that never occur while the narrative appears elsewhere (absent).
 */
export function reviewPoints(tab: CrossTab): ReviewPoint[] {
  const points: ReviewPoint[] = []
  for (const n of tab.narratives) {
    const present = tab.groups.filter((g) => tab.counts[n][g] > 0)
    const total = present.reduce((s, g) => s + tab.counts[n][g], 0)
    if (present.length === 1 && total >= 2 && tab.groups.length > 1) {
      points.push({ narrative: n, kind: 'concentrated', groups: present, detail: `All ${total} cases with “${n}” are in ${present[0]}.` })
    } else if (present.length > 0 && present.length < tab.groups.length) {
      const missing = tab.groups.filter((g) => !present.includes(g))
      points.push({ narrative: n, kind: 'absent', groups: missing, detail: `“${n}” never appears in ${missing.join(', ')}.` })
    }
  }
  return points
}

/** The fictional 20-case collection from the build plan (section 11.4). */
export function sampleCollection(): { groups: string[]; narratives: string[]; cases: TaggedCase[] } {
  const groups = ['Group A', 'Group B', 'Group C', 'Group D']
  const narratives = ['Missed appointments', 'Expresses mistrust', 'Self-advocacy', 'Active engagement']
  // counts[narrative] = [A, B, C, D]
  const plan: Record<string, number[]> = {
    'Missed appointments': [3, 0, 0, 0],
    'Expresses mistrust': [2, 1, 0, 0],
    'Self-advocacy': [0, 2, 3, 1],
    'Active engagement': [0, 2, 2, 4],
  }
  const cases: TaggedCase[] = []
  groups.forEach((g, gi) => {
    for (let i = 0; i < 5; i++) cases.push({ id: `${g.slice(-1)}${i + 1}`, group: g, narratives: [] })
    const mine = cases.filter((c) => c.group === g)
    for (const n of narratives) {
      // Spread each narrative across the group's cases deterministically.
      for (let k = 0; k < plan[n][gi]; k++) mine[(k + narratives.indexOf(n)) % 5].narratives.push(n)
    }
  })
  return { groups, narratives, cases }
}
