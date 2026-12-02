const RINGS = 13
const ring = Array.from({ length: RINGS }, (_, i) => i)

// One loop of wire, drawn 1:1 in pixels. A ring wrapped round the top edge is seen
// almost edge-on, so it reads as a narrow symmetric arch sitting over its hole: up the
// front of the page from the hole (8, 49), over the edge (y = 30), then behind the paper.
// Three stacked strokes give it a round metal body rather than a flat gradient.
const LOOP = 'M8 49C8.1 44 8.2 38 8.4 31.5 8.6 20 10.7 12.4 13.9 12.4c3.3 0 5.4 7.4 5.2 18.1'

export function Holes() {
  return (
    <div className="holes" aria-hidden="true">
      {ring.map((i) => (
        <span key={i} />
      ))}
    </div>
  )
}

export function Spiral() {
  return (
    <div className="spiral" aria-hidden="true">
      {ring.map((i) => (
        <span key={i}>
          <svg className="coil" viewBox="0 0 34 76" width="34" height="76">
            <path className="coil__dark" d={LOOP} />
            <path className="coil__mid" d={LOOP} />
            <path className="coil__hi" d={LOOP} />
          </svg>
        </span>
      ))}
    </div>
  )
}
