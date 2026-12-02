import { useCallback, useEffect, useRef, useState } from 'react'
import config from './config'
import { pages, pathFor, indexForPath, labelFor } from './lib/pages'
import { reducedMotion } from './lib/motion'
import { usePrefs } from './lib/prefs'
import Desk from './components/Desk'
import LampCord from './components/LampCord'
import Notebook from './components/Notebook'
import Tabs from './components/Tabs'
import Toolbar from './components/Toolbar'

export default function App() {
  const prefs = usePrefs()
  const [current, setCurrent] = useState(() => indexForPath(window.location.pathname))
  const [flip, setFlip] = useState(null)

  // Mirror of navigation state that event handlers can read synchronously,
  // so rapid key presses queue up instead of reading stale React state.
  const nav = useRef({ current, flip: null, queued: null })

  const go = useCallback((target, { push = true } = {}) => {
    const s = nav.current
    const to = Math.max(0, Math.min(pages.length - 1, target))
    if (s.flip) {
      s.queued = { to, push }
      return
    }
    if (to === s.current) return
    if (push) window.history.pushState(null, '', pathFor(to))
    if (reducedMotion()) {
      s.current = to
      setCurrent(to)
      return
    }
    s.flip = { from: s.current, to, dir: to > s.current ? 'forward' : 'back' }
    setFlip(s.flip)
  }, [])

  const step = useCallback(
    (delta) => {
      const s = nav.current
      go((s.queued?.to ?? s.flip?.to ?? s.current) + delta)
    },
    [go],
  )

  const onFlipEnd = useCallback(() => {
    const s = nav.current
    if (!s.flip) return
    s.current = s.flip.to
    s.flip = null
    setCurrent(s.current)
    setFlip(null)
    const queued = s.queued
    s.queued = null
    if (queued) go(queued.to, { push: queued.push })
  }, [go])

  const target = flip ? flip.to : current

  useEffect(() => {
    const onPop = () => go(indexForPath(window.location.pathname), { push: false })
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [go])

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return
      if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'Escape') go(1)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, step])

  useEffect(() => {
    const page = pages[target]
    document.title = page.kind === 'cover' ? `${config.title} · ${config.author}` : `${page.title} · ${config.title}`
  }, [target])

  return (
    <>
      <Desk theme={prefs.theme} />
      <div className="app">
        <header className="topbar">
          <a
            className="brand"
            href="/"
            onClick={(e) => {
              e.preventDefault()
              go(0)
            }}
          >
            <span className="brand__title">{config.brand}</span>
          </a>
          <LampCord theme={prefs.theme} onToggle={prefs.toggleTheme} />
        </header>

        <main className="stage">
          <div className="book">
            <Tabs pages={pages} active={target} go={go} />
            <Notebook pages={pages} current={current} flip={flip} onFlipEnd={onFlipEnd} go={go} step={step} prefs={prefs} />
          </div>
        </main>

        <Toolbar index={target} total={pages.length} step={step} prefs={prefs} />
      </div>

      <p className="sr-only" aria-live="polite">
        {pages[target].title}, {labelFor(target)}
      </p>
    </>
  )
}
