import type { LexiconEntry } from '../types/schemas'

export type LexiconMatch = {
  entry: LexiconEntry
  text: string
  start: number
  end: number
  /** Context the reviewer should consider before acting on the flag. */
  warnings: string[]
}

const NEGATIONS = ['not', 'no', 'never', 'without', "isn't", "wasn't", 'nor', 'hardly']

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** "great potential" also matches "great  potential"; "hard-working" matches "hard working". */
function phrasePattern(phrase: string) {
  return phrase
    .trim()
    .split(/[\s-]+/)
    .map(escapeRegExp)
    .join('[\\s-]+')
}

export function buildMatchers(entries: LexiconEntry[]) {
  return entries.map((entry) => {
    const forms = [entry.phrase, ...entry.variants].sort((a, b) => b.length - a.length).map(phrasePattern)
    return { entry, regex: new RegExp(`(?<![\\w-])(?:${forms.join('|')})(?![\\w-])`, 'gi') }
  })
}

function contextWarnings(text: string, start: number, end: number): string[] {
  const warnings: string[] = []
  const before = text.slice(Math.max(0, start - 40), start).toLowerCase()
  const prevWords = before.split(/[^a-z']+/).filter(Boolean).slice(-3)
  if (prevWords.some((w) => NEGATIONS.includes(w))) warnings.push('Possible negation nearby: check the meaning.')
  const quotesBefore = (text.slice(0, start).match(/["“”]/g) ?? []).length
  if (quotesBefore % 2 === 1) warnings.push('Appears inside a quotation: it may be someone else’s words.')
  const sentenceStart = Math.max(text.lastIndexOf('.', start), text.lastIndexOf('?', start), text.lastIndexOf('!', start))
  const sentence = text.slice(sentenceStart + 1, end + 60).toLowerCase()
  if (/\b(may|might|possibly|perhaps)\b/.test(sentence)) warnings.push('Hedged or ambiguous wording: review in context.')
  return warnings
}

/**
 * Rule-based scan. Matches whole words/phrases case-insensitively; overlapping
 * matches keep the longest. Results are review points, never a bias score.
 */
export function scanText(text: string, entries: LexiconEntry[]): LexiconMatch[] {
  const found: LexiconMatch[] = []
  for (const { entry, regex } of buildMatchers(entries)) {
    regex.lastIndex = 0
    for (let m = regex.exec(text); m; m = regex.exec(text)) {
      found.push({ entry, text: m[0], start: m.index, end: m.index + m[0].length, warnings: [] })
    }
  }
  found.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start))
  const kept: LexiconMatch[] = []
  for (const f of found) {
    const last = kept.at(-1)
    if (last && f.start < last.end) continue
    kept.push({ ...f, warnings: contextWarnings(text, f.start, f.end) })
  }
  return kept
}

export type Segment = { text: string; match?: LexiconMatch }

/** Split text into plain and matched segments for highlighting. */
export function segment(text: string, matches: LexiconMatch[]): Segment[] {
  const out: Segment[] = []
  let pos = 0
  for (const m of matches) {
    if (m.start > pos) out.push({ text: text.slice(pos, m.start) })
    out.push({ text: text.slice(m.start, m.end), match: m })
    pos = m.end
  }
  if (pos < text.length) out.push({ text: text.slice(pos) })
  return out
}

export function groupByCategory(matches: LexiconMatch[]) {
  const groups = new Map<string, LexiconMatch[]>()
  for (const m of matches) groups.set(m.entry.category, [...(groups.get(m.entry.category) ?? []), m])
  return groups
}
