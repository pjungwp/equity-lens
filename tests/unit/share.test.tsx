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
    await userEvent.click(screen.getAllByRole('button', { name: /^Share/ })[0])
    expect(await screen.findByRole('img', { name: /QR code for http/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Download QR code' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy link' })).toBeInTheDocument()
  })
  it('opens install instructions from the download button', async () => {
    await renderAt('/')
    await userEvent.click(screen.getAllByRole('button', { name: /Download app|Download the app/ })[0])
    expect(await screen.findByRole('heading', { name: 'Download the app' })).toBeInTheDocument()
    expect(screen.getByRole('dialog')).toHaveTextContent(/Add to Home Screen|Install app|Install Equity Lens|Add to Dock/)
  })
})
