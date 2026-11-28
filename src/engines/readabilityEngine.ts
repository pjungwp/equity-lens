/**
 * English readability (Flesch Reading Ease and Flesch–Kincaid Grade Level).
 * Syllables are estimated with a standard heuristic, so scores are approximate.
 */

export function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (!w) return 0
  if (w.length <= 3) return 1
  const trimmed = w.replace(/(?:[^laeiouy]es|[^laeiouy]ed|[^laeiouy]e)$/, '').replace(/^y/, '')
  const groups = trimmed.match(/[aeiouy]{1,2}/g)
  return Math.max(1, groups ? groups.length : 1)
}

export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => /[a-z]/i.test(s))
}

export function words(text: string): string[] {
  return text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) ?? []
}

export type Readability = {
  sentences: number
  words: number
  syllables: number
  wordsPerSentence: number
  syllablesPerWord: number
  fleschReadingEase: number
  fleschKincaidGrade: number
  longSentences: string[]
  complexWords: string[]
}

export function analyzeReadability(text: string, longSentenceWords = 20): Readability | null {
  const sents = splitSentences(text)
  const ws = words(text)
  if (!sents.length || !ws.length) return null
  const syll = ws.reduce((n, w) => n + countSyllables(w), 0)
  const wps = ws.length / sents.length
  const spw = syll / ws.length
  const round1 = (x: number) => Math.round(x * 10) / 10
  return {
    sentences: sents.length,
    words: ws.length,
    syllables: syll,
    wordsPerSentence: round1(wps),
    syllablesPerWord: Math.round(spw * 100) / 100,
    fleschReadingEase: round1(206.835 - 1.015 * wps - 84.6 * spw),
    fleschKincaidGrade: round1(Math.max(0, 0.39 * wps + 11.8 * spw - 15.59)),
    longSentences: sents.filter((s) => words(s).length > longSentenceWords),
    complexWords: [...new Set(ws.filter((w) => countSyllables(w) >= 3).map((w) => w.toLowerCase()))],
  }
}

export type JargonEntry = { term: string; variants?: string[]; plain: string }
export type JargonHit = { term: string; found: string; plain: string; count: number }

export function findJargon(text: string, dictionary: JargonEntry[]): JargonHit[] {
  const hits: JargonHit[] = []
  for (const d of dictionary) {
    const forms = [d.term, ...(d.variants ?? [])].map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    const re = new RegExp(`(?<![\\w-])(?:${forms.join('|')})(?![\\w-])`, 'gi')
    const all = text.match(re)
    if (all?.length) hits.push({ term: d.term, found: all[0], plain: d.plain, count: all.length })
  }
  return hits
}

export function readingLevelLabel(grade: number): string {
  if (grade <= 6) return 'Easy to read (about grade 6 or below)'
  if (grade <= 8) return 'Fairly easy (grades 7–8)'
  if (grade <= 12) return 'Difficult for many readers (high school level)'
  return 'Very difficult (college level)'
}
