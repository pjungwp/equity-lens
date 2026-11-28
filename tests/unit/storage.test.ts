import { beforeEach, describe, expect, it } from 'vitest'
import { PreferencesSchema, UserProgressSchema } from '../../src/types/schemas'
import { clearAllStored, readStored, STORAGE_PREFIX, writeStored } from '../../src/utils/storage'
import { defaultPreferences, emptyProgress } from '../../src/app/AppProvider'

describe('local storage helpers', () => {
  beforeEach(() => localStorage.clear())

  it('round-trips versioned data', () => {
    const progress = { ...emptyProgress, completedModules: ['understand-ai-bias'] }
    writeStored('progress', progress)
    expect(readStored('progress', UserProgressSchema, emptyProgress)).toEqual(progress)
  })

  it('stores preferences bare so index.html can read them', () => {
    writeStored('preferences', { theme: 'dark', textSize: 'large' }, { bare: true })
    expect(JSON.parse(localStorage.getItem(STORAGE_PREFIX + 'preferences')!)).toEqual({ theme: 'dark', textSize: 'large' })
    expect(readStored('preferences', PreferencesSchema, defaultPreferences)).toEqual({ theme: 'dark', textSize: 'large' })
  })

  it('falls back on corrupt, invalid or outdated data', () => {
    localStorage.setItem(STORAGE_PREFIX + 'progress', '{not json')
    expect(readStored('progress', UserProgressSchema, emptyProgress)).toBe(emptyProgress)

    localStorage.setItem(STORAGE_PREFIX + 'progress', JSON.stringify({ v: 1, data: { completedModules: 'x' } }))
    expect(readStored('progress', UserProgressSchema, emptyProgress)).toBe(emptyProgress)

    localStorage.setItem(STORAGE_PREFIX + 'progress', JSON.stringify({ v: 999, data: emptyProgress }))
    expect(readStored('progress', UserProgressSchema, emptyProgress)).toBe(emptyProgress)
  })

  it('clears only Equity Lens keys', () => {
    writeStored('progress', emptyProgress)
    localStorage.setItem('other-app', 'keep')
    clearAllStored()
    expect(localStorage.getItem(STORAGE_PREFIX + 'progress')).toBeNull()
    expect(localStorage.getItem('other-app')).toBe('keep')
  })
})
