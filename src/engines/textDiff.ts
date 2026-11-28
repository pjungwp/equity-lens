/** Word-level diff (longest common subsequence). Runs locally; capped for performance. */
export type DiffPart = { text: string; kind: 'same' | 'removed' | 'added' }

const MAX_TOKENS = 2500

export function tokenize(s: string): string[] {
  return s.match(/\s+|[^\s]+/g) ?? []
}

export function diffWords(a: string, b: string): { parts: DiffPart[]; truncated: boolean } {
  let x = tokenize(a)
  let y = tokenize(b)
  const truncated = x.length > MAX_TOKENS || y.length > MAX_TOKENS
  x = x.slice(0, MAX_TOKENS)
  y = y.slice(0, MAX_TOKENS)
  const n = x.length
  const m = y.length
  const dp: Uint16Array[] = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1))
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const parts: DiffPart[] = []
  const push = (text: string, kind: DiffPart['kind']) => {
    const last = parts.at(-1)
    if (last && last.kind === kind) last.text += text
    else parts.push({ text, kind })
  }
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (x[i] === y[j]) {
      push(x[i], 'same')
      i++
      j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) push(x[i++], 'removed')
    else push(y[j++], 'added')
  }
  while (i < n) push(x[i++], 'removed')
  while (j < m) push(y[j++], 'added')
  return { parts, truncated }
}
