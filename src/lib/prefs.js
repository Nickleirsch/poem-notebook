import { useEffect, useState } from 'react'

const KEY = 'notepadview:prefs'
export const SIZES = [0.88, 1, 1.14, 1.3]

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

function save(value) {
  try {
    localStorage.setItem(KEY, JSON.stringify(value))
  } catch {
    /* private mode: preferences just won't persist */
  }
}

export function usePrefs() {
  const [prefs, setPrefs] = useState(() => {
    const saved = load()
    return {
      theme: document.documentElement.dataset.theme === 'night' ? 'night' : 'day',
      themeChosen: Boolean(saved.theme),
      script: saved.script === 'type' ? 'type' : 'hand',
      size: SIZES.includes(saved.size) ? saved.size : 1,
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = prefs.theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', prefs.theme === 'night' ? '#1c1510' : '#e9e1d1')
    save({ script: prefs.script, size: prefs.size, ...(prefs.themeChosen && { theme: prefs.theme }) })
  }, [prefs])

  // Follow the OS setting until the reader pulls the lamp cord themselves.
  useEffect(() => {
    if (prefs.themeChosen) return
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setPrefs((p) => ({ ...p, theme: mq.matches ? 'night' : 'day' }))
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [prefs.themeChosen])

  const sizeIndex = SIZES.indexOf(prefs.size)

  return {
    ...prefs,
    toggleTheme: () => setPrefs((p) => ({ ...p, theme: p.theme === 'night' ? 'day' : 'night', themeChosen: true })),
    setScript: (script) => setPrefs((p) => ({ ...p, script })),
    canShrink: sizeIndex > 0,
    canGrow: sizeIndex < SIZES.length - 1,
    resize: (delta) =>
      setPrefs((p) => {
        const i = Math.min(SIZES.length - 1, Math.max(0, SIZES.indexOf(p.size) + delta))
        return { ...p, size: SIZES[i] }
      }),
  }
}
