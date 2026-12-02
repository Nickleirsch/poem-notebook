// Hand-drawn SVG bits. `pathLength="1"` lets CSS draw any of them with stroke-dashoffset.

export function Arrow({ className }) {
  return (
    <svg className={className} viewBox="0 0 56 18" aria-hidden="true">
      <path pathLength="1" d="M3 10.5c9-1.8 20-2.6 31-1.4 5 .5 10 .4 17-.9M43.5 3.2c2.6 2 5.4 3.6 8.4 5.2-3 1.8-5.6 4-8 6.6" />
    </svg>
  )
}
