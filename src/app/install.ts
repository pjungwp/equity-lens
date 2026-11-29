/**
 * "Download" = install Equity Lens as an app (Progressive Web App) from the browser.
 * Chrome, Edge and Android fire `beforeinstallprompt`, which we keep so a button can
 * show the browser's own install dialog. Safari has no such event, so we show steps instead.
 * The listener is registered at startup (main.tsx) because the event can fire before React renders.
 */
type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

let deferred: InstallPromptEvent | null = null
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

export function initInstallCapture() {
  if (typeof window === 'undefined') return
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred = e as InstallPromptEvent
    notify()
  })
  window.addEventListener('appinstalled', () => {
    deferred = null
    notify()
  })
}

export function canPromptInstall() {
  return deferred !== null
}

export function subscribeInstall(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export async function promptInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferred) return 'unavailable'
  const e = deferred
  await e.prompt()
  const { outcome } = await e.userChoice
  if (outcome === 'accepted') deferred = null
  notify()
  return outcome
}

export function isInstalled() {
  if (typeof window === 'undefined') return false
  const standalone = window.matchMedia?.('(display-mode: standalone)').matches
  return !!standalone || (navigator as Navigator & { standalone?: boolean }).standalone === true
}

export type Platform = 'ios' | 'android' | 'mac-safari' | 'desktop'
export type Browser = 'safari' | 'ios-other' | 'samsung' | 'firefox' | 'edge' | 'chrome' | 'other'

/** Browser family, so the steps can name the right menu. iOS Chrome/Firefox/Edge report CriOS/FxiOS/EdgiOS. */
export function detectBrowser(ua = navigator.userAgent): Browser {
  if (/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)) return 'ios-other'
  if (/SamsungBrowser/.test(ua)) return 'samsung'
  if (/Firefox\//.test(ua)) return 'firefox'
  if (/Edg\//.test(ua)) return 'edge'
  if (/Chrome|Chromium/.test(ua)) return 'chrome'
  if (/Safari/.test(ua)) return 'safari'
  return 'other'
}

export function detectPlatform(ua = navigator.userAgent, touchPoints = navigator.maxTouchPoints ?? 0): Platform {
  const iPadOS = /Macintosh/.test(ua) && touchPoints > 1
  if (/iPhone|iPad|iPod/.test(ua) || iPadOS) return 'ios'
  if (/Android/.test(ua)) return 'android'
  if (/Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg\//.test(ua)) return 'mac-safari'
  return 'desktop'
}
