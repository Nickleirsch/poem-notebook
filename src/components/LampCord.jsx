import { useState } from 'react'

export default function LampCord({ theme, onToggle }) {
  const [tugs, setTugs] = useState(0)
  const night = theme === 'night'

  return (
    <button
      type="button"
      className="cord"
      aria-label={night ? 'Turn the lights on' : 'Turn the lights off'}
      aria-pressed={night}
      onClick={() => {
        setTugs((n) => n + 1)
        onToggle()
      }}
    >
      {/* Re-keying restarts the tug animation on every click */}
      <span className="cord__pull" key={tugs} data-tugged={tugs > 0}>
        <span className="cord__string" />
        <span className="cord__bead" />
      </span>
      <span className="cord__label" aria-hidden="true">
        {night ? 'lights on' : 'lights off'}
      </span>
    </button>
  )
}
