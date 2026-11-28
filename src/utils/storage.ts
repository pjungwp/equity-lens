import type { z } from 'zod'

/**
 * Local-only persistence (build plan section 19): nothing leaves the browser.
 * Every read is validated; unreadable or outdated data falls back to defaults
 * instead of breaking the app. Storage can be unavailable (private mode), so
 * every call is guarded.
 */

export const STORAGE_PREFIX = 'equity-lens:'

/** Bump when a stored shape changes incompatibly; old data is then discarded. */
export const STORAGE_VERSION = 1

type Envelope = { v: number; data: unknown }

export function readStored<T>(key: string, schema: z.ZodType<T>, fallback: T): T {
  try {
    const raw = globalThis.localStorage?.getItem(STORAGE_PREFIX + key)
    if (!raw) return fallback
    const parsed: unknown = JSON.parse(raw)
    // Preferences are stored bare so index.html can read them before React loads.
    const candidate =
      parsed && typeof parsed === 'object' && 'v' in parsed && 'data' in parsed
        ? (parsed as Envelope).v === STORAGE_VERSION
          ? (parsed as Envelope).data
          : undefined
        : parsed
    const result = schema.safeParse(candidate)
    return result.success ? result.data : fallback
  } catch {
    return fallback
  }
}

export function writeStored(key: string, value: unknown, { bare = false } = {}): void {
  try {
    const payload = bare ? value : ({ v: STORAGE_VERSION, data: value } satisfies Envelope)
    globalThis.localStorage?.setItem(STORAGE_PREFIX + key, JSON.stringify(payload))
  } catch {
    // Storage full or blocked: the app keeps working for this session.
  }
}

/** Removes everything Equity Lens has stored in this browser. */
export function clearAllStored(): void {
  try {
    const storage = globalThis.localStorage
    if (!storage) return
    const keys: string[] = []
    for (let i = 0; i < storage.length; i++) {
      const k = storage.key(i)
      if (k?.startsWith(STORAGE_PREFIX)) keys.push(k)
    }
    keys.forEach((k) => storage.removeItem(k))
  } catch {
    // ignore
  }
}
