import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  PreferencesSchema,
  UserProgressSchema,
  type Preferences,
  type UserProgress,
} from '../types/schemas'
import { clearAllStored, readStored, writeStored } from '../utils/storage'
import { UpdateProvider } from './UpdateContext'

export const defaultPreferences: Preferences = { theme: 'system', textSize: 'normal' }

export const emptyProgress: UserProgress = {
  completedModules: [],
  lastVisitedScreen: {},
  assessmentAttempts: [],
  bookmarkedQuestions: [],
  bookmarkedReferences: [],
  visitedTools: [],
}

type AppState = {
  preferences: Preferences
  setPreferences: (update: Partial<Preferences>) => void
  progress: UserProgress
  updateProgress: (update: (current: UserProgress) => UserProgress) => void
  resetLocalData: () => void
}

const AppContext = createContext<AppState | null>(null)

function prefersDark(): boolean {
  return globalThis.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

function applyPreferences(p: Preferences) {
  const root = document.documentElement
  const dark = p.theme === 'dark' || (p.theme === 'system' && prefersDark())
  root.dataset.theme = dark ? 'dark' : 'light'
  root.dataset.textSize = p.textSize
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [preferences, setPrefState] = useState<Preferences>(() =>
    readStored('preferences', PreferencesSchema, defaultPreferences),
  )
  const [progress, setProgress] = useState<UserProgress>(() =>
    readStored('progress', UserProgressSchema, emptyProgress),
  )

  useEffect(() => {
    applyPreferences(preferences)
    if (preferences.theme !== 'system') return
    const mq = globalThis.matchMedia?.('(prefers-color-scheme: dark)')
    const onChange = () => applyPreferences(preferences)
    mq?.addEventListener('change', onChange)
    return () => mq?.removeEventListener('change', onChange)
  }, [preferences])

  const setPreferences = useCallback((update: Partial<Preferences>) => {
    setPrefState((current) => {
      const next = { ...current, ...update }
      // Stored bare so index.html can apply it before first paint.
      writeStored('preferences', next, { bare: true })
      return next
    })
  }, [])

  const updateProgress = useCallback((update: (current: UserProgress) => UserProgress) => {
    setProgress((current) => {
      const next = update(current)
      writeStored('progress', next)
      return next
    })
  }, [])

  const resetLocalData = useCallback(() => {
    clearAllStored()
    setPrefState(defaultPreferences)
    setProgress(emptyProgress)
  }, [])

  const value = useMemo(
    () => ({ preferences, setPreferences, progress, updateProgress, resetLocalData }),
    [preferences, setPreferences, progress, updateProgress, resetLocalData],
  )

  return (
    <AppContext.Provider value={value}>
      <UpdateProvider>{children}</UpdateProvider>
    </AppContext.Provider>
  )
}

export function useApp(): AppState {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
