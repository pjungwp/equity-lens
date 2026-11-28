import { createContext, useContext, type ReactNode } from 'react'
import { useUpdateCheck } from './updateCheck'

type UpdateState = ReturnType<typeof useUpdateCheck>
const UpdateContext = createContext<UpdateState | null>(null)

export function UpdateProvider({ children, enabled }: { children: ReactNode; enabled?: boolean }) {
  const state = useUpdateCheck(enabled === undefined ? undefined : { enabled })
  return <UpdateContext.Provider value={state}>{children}</UpdateContext.Provider>
}

export function useUpdates(): UpdateState {
  const ctx = useContext(UpdateContext)
  if (!ctx) throw new Error('useUpdates must be used inside UpdateProvider')
  return ctx
}
