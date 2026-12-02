import { useEffect, useRef } from 'react'
import { FLIP_MS } from '../lib/motion'
import Page from './Page'
import { Holes, Spiral } from './Binding'

function useSwipe(step) {
  const start = useRef(null)
  return {
    onPointerDown: (e) => {
      if (e.pointerType !== 'mouse') start.current = { x: e.clientX, y: e.clientY, t: performance.now() }
    },
    onPointerUp: (e) => {
      const s = start.current
      start.current = null
      if (!s) return
      const dx = e.clientX - s.x
      const dy = e.clientY - s.y
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4 && performance.now() - s.t < 700) step(dx < 0 ? 1 : -1)
    },
    onPointerCancel: () => {
      start.current = null
    },
  }
}

export default function Notebook({ pages, current, flip, onFlipEnd, go, step, prefs }) {
  // During a forward flip the destination is already underneath and the old page lifts away.
  // During a backward flip the old page stays put and the destination falls back down on top.
  const base = flip ? (flip.dir === 'forward' ? flip.to : flip.from) : current
  const leaf = flip ? (flip.dir === 'forward' ? flip.from : flip.to) : null
  const swipe = useSwipe(step)

  // Safety net in case animationend never fires (e.g. the tab was backgrounded).
  useEffect(() => {
    if (!flip) return
    const timer = setTimeout(onFlipEnd, FLIP_MS + 300)
    return () => clearTimeout(timer)
  }, [flip, onFlipEnd])

  const shared = { total: pages.length, go, step }

  return (
    <div
      className="notebook"
      data-script={prefs.script}
      data-left={Math.min(2, pages.length - 1 - base)}
      style={{ '--scale': prefs.size, '--flip-ms': `${FLIP_MS}ms` }}
      {...swipe}
    >
      <div className="notebook__back" aria-hidden="true" />
      <div className="notebook__sheets" aria-hidden="true" />

      <Page key={`page-${base}`} page={pages[base]} index={base} {...shared} />

      {flip && (
        <>
          <div key={`shade-${flip.from}-${flip.to}`} className={`flip-shade flip-shade--${flip.dir}`} aria-hidden="true" />
          <div
            key={`leaf-${flip.from}-${flip.to}`}
            className={`leaf leaf--${flip.dir}`}
            onAnimationEnd={(e) => e.target === e.currentTarget && onFlipEnd()}
            aria-hidden="true"
            inert
          >
            <div className="leaf__face leaf__front">
              <Page page={pages[leaf]} index={leaf} still {...shared} />
            </div>
            <div className={`leaf__face leaf__back leaf__back--${pages[leaf].kind}`}>
              <Holes />
            </div>
          </div>
        </>
      )}

      <Spiral />
    </div>
  )
}
