import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { detectPlatform } from '../../src/app/install'
import { qrMatrix } from '../../src/components/share/QrCode'
import { renderAt, setupBrowser } from './helpers'

describe('QR code', () => {
  it('encodes a URL locally into a square matrix with finder patterns', () => {
    const m = qrMatrix('https://example.org/')
    expect(m.length).toBeGreaterThanOrEqual(21)
    expect(m.every((row) => row.length === m.length)).toBe(true)
    // top-left finder pattern: dark 7-module border
    expect(m[0].slice(0, 7).every(Boolean)).toBe(true)
    expect(m[6].slice(0, 7).every(Boolean)).toBe(true)
  })
})

describe('install platform detection', () => {
  it('recognises iPhone, iPadOS, Android, Mac Safari and desktop Chrome', () => {
    expect(detectPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari', 5)).toBe('ios')
    expect(detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605', 5)).toBe('ios')
    expect(detectPlatform('Mozilla/5.0 (Linux; Android 15) Chrome/140 Mobile Safari', 5)).toBe('android')
    expect(detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18 Safari/605', 0)).toBe('mac-safari')
    expect(detectPlatform('Mozilla/5.0 (Windows NT 10.0) Chrome/140 Safari/537', 0)).toBe('desktop')
  })
})

describe('header share and download buttons', () => {
  beforeEach(setupBrowser)
  it('opens a share dialog with a QR code of the app link', async () => {
    await renderAt('/')
    await userEvent.click(screen.getAllByRole('button', { name: 'Share' })[0])
    expect(await screen.findByRole('img', { name: /QR code for http/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Download QR code' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy link' })).toBeInTheDocument()
  })
  it('opens install instructions from the download button', async () => {
    await renderAt('/')
    await userEvent.click(screen.getAllByRole('button', { name: 'Download' })[0])
    expect(await screen.findByRole('heading', { name: 'Download the app' })).toBeInTheDocument()
    expect(screen.getByRole('dialog')).toHaveTextContent(/Add to Home Screen|Install app|Install Equity Lens|Add to Dock/)
  })
})

describe('install detection', () => {
  it('recognises each platform and browser', async () => {
    const { detectPlatform, detectBrowser } = await import('../../src/app/install')
    const iphoneSafari = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
    const iphoneChrome = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/130.0 Mobile/15E148 Safari/604.1'
    const ipadAsMac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'
    const samsung = 'Mozilla/5.0 (Linux; Android 15; SM-F966U) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/27.0 Chrome/125.0 Mobile Safari/537.36'
    const windowsEdge = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36 Edg/130.0'
    expect(detectPlatform(iphoneSafari, 5)).toBe('ios')
    expect(detectBrowser(iphoneChrome)).toBe('ios-other')
    expect(detectPlatform(ipadAsMac, 5)).toBe('ios')
    expect(detectPlatform(ipadAsMac, 0)).toBe('mac-safari')
    expect([detectPlatform(samsung, 5), detectBrowser(samsung)]).toEqual(['android', 'samsung'])
    expect([detectPlatform(windowsEdge, 0), detectBrowser(windowsEdge)]).toEqual(['desktop', 'edge'])
  })
})
