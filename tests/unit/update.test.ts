import { describe, expect, it, vi } from 'vitest'
import { fetchRemoteVersion, isNewer } from '../../src/app/updateCheck'
import { APP_VERSION, BUILD_ID } from '../../src/content/curriculum'
import pkg from '../../package.json'

describe('self update check', () => {
  it('exposes the package version to the app', () => {
    expect(APP_VERSION).toBe(pkg.version)
    expect(BUILD_ID.length).toBeGreaterThan(0)
  })
  it('flags an update only when the deployed build differs', () => {
    expect(isNewer({ version: '0.2.0', build: 'abc' }, 'xyz')).toBe(true)
    expect(isNewer({ version: '0.1.0', build: 'xyz' }, 'xyz')).toBe(false)
    expect(isNewer(null, 'xyz')).toBe(false)
  })
  it('fetches version.json bypassing caches and tolerates failures', async () => {
    const ok = vi.fn(async () => new Response(JSON.stringify({ version: '0.2.0', build: 'b2' })))
    expect(await fetchRemoteVersion(ok as unknown as typeof fetch)).toEqual({ version: '0.2.0', build: 'b2' })
    const [url, init] = ok.mock.calls[0] as unknown as [string, RequestInit]
    expect(url).toMatch(/^\/version\.json\?t=\d+/)
    expect(init.cache).toBe('no-store')
    const fail = vi.fn(async () => {
      throw new Error('offline')
    })
    expect(await fetchRemoteVersion(fail as unknown as typeof fetch)).toBeNull()
    const bad = vi.fn(async () => new Response('{"nope":1}'))
    expect(await fetchRemoteVersion(bad as unknown as typeof fetch)).toBeNull()
  })
})
