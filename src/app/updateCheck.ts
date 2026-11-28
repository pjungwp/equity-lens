import { useCallback, useEffect, useState } from 'react'
import { BUILD_ID } from '../content/curriculum'

/**
 * Equity Lens checks for new releases itself instead of relying on the browser cache.
 * Each build writes /version.json with a unique build id. The app fetches it, bypassing
 * every cache, when it loads, when the tab becomes visible again, and every 15 minutes.
 * If the deployed build differs from the running one, the user is offered a reload.
 */
export const UPDATE_INTERVAL_MS = 15 * 60 * 1000

export type RemoteVersion = { version: string; build: string }

export async function fetchRemoteVersion(fetcher: typeof fetch = fetch): Promise<RemoteVersion | null> {
  try {
    const res = await fetcher(`/version.json?t=${Date.now()}`, { cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } })
    if (!res.ok) return null
    const data = (await res.json()) as Partial<RemoteVersion>
    return typeof data.build === 'string' && typeof data.version === 'string' ? { version: data.version, build: data.build } : null
  } catch {
    return null // offline or blocked: try again later
  }
}

export function isNewer(remote: RemoteVersion | null, currentBuild = BUILD_ID) {
  return !!remote && remote.build !== currentBuild
}

export function useUpdateCheck({ enabled = !import.meta.env.DEV && import.meta.env.MODE !== 'test' } = {}) {
  const [available, setAvailable] = useState<RemoteVersion | null>(null)
  const [checking, setChecking] = useState(false)
  const [lastChecked, setLastChecked] = useState<Date | null>(null)

  const check = useCallback(async () => {
    setChecking(true)
    const remote = await fetchRemoteVersion()
    setChecking(false)
    setLastChecked(new Date())
    if (isNewer(remote)) setAvailable(remote)
    return isNewer(remote)
  }, [])

  useEffect(() => {
    if (!enabled) return
    void check()
    const onVisible = () => document.visibilityState === 'visible' && void check()
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('online', onVisible)
    const timer = window.setInterval(() => void check(), UPDATE_INTERVAL_MS)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('online', onVisible)
      window.clearInterval(timer)
    }
  }, [enabled, check])

  return { available, checking, lastChecked, check, dismiss: () => setAvailable(null) }
}

/**
 * index.html and version.json are served with no-cache headers (netlify.toml) and every
 * script and stylesheet has a content hash in its name, so a reload fetches the new release.
 */
export function reloadToUpdate() {
  window.location.reload()
}
