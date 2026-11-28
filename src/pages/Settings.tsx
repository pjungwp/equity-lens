import { useState } from 'react'
import { useApp } from '../app/AppProvider'
import { Card } from '../components/cards/Card'
import { PageHeader } from '../components/shared/PageHeader'
import type { Preferences } from '../types/schemas'

function Choice<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string
  name: string
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
}) {
  return (
    <fieldset>
      <legend className="font-semibold text-ink">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line px-4 has-[:checked]:border-learn has-[:checked]:bg-learn-soft"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="accent-[var(--el-learn)]"
            />
            <span className="text-sm text-ink">{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function Settings() {
  const { preferences, setPreferences, resetLocalData } = useApp()
  const [confirming, setConfirming] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  return (
    <>
      <PageHeader eyebrow="Settings" title="Display and data" />
      <div className="space-y-4">
        <Card>
          <Choice<Preferences['theme']>
            legend="Appearance"
            name="theme"
            value={preferences.theme}
            onChange={(theme) => setPreferences({ theme })}
            options={[
              { value: 'system', label: 'Match device' },
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
        </Card>
        <Card>
          <Choice<Preferences['textSize']>
            legend="Text size"
            name="textSize"
            value={preferences.textSize}
            onChange={(textSize) => setPreferences({ textSize })}
            options={[
              { value: 'normal', label: 'Normal' },
              { value: 'large', label: 'Large' },
              { value: 'extra-large', label: 'Extra large' },
            ]}
          />
        </Card>
        <Card>
          <h2 className="font-semibold text-ink">Your saved data</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Progress, quiz answers, bookmarks and settings are stored only in this browser. Erasing them cannot be undone.
          </p>
          {!confirming ? (
            <button
              type="button"
              onClick={() => {
                setConfirming(true)
                setResetDone(false)
              }}
              className="mt-4 min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink hover:bg-surface-muted"
            >
              Erase my local data
            </button>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-sm text-ink">Erase everything Equity Lens saved here?</span>
              <button
                type="button"
                onClick={() => {
                  resetLocalData()
                  setConfirming(false)
                  setResetDone(true)
                }}
                className="min-h-11 rounded-xl bg-navy px-4 text-sm font-semibold text-white dark:bg-[#9cc3e0] dark:text-[#0f1a22]"
              >
                Yes, erase
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-ink"
              >
                Cancel
              </button>
            </div>
          )}
          <p role="status" className="mt-2 text-sm text-learn">
            {resetDone ? 'Your local data was erased.' : ''}
          </p>
        </Card>
      </div>
    </>
  )
}
