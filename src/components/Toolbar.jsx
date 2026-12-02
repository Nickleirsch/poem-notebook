import { labelFor } from '../lib/pages'

export default function Toolbar({ index, total, step, prefs }) {
  return (
    <div className="dock">
      <div className="toolbar" role="toolbar" aria-label="Reading controls">
        <button type="button" className="tool" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous page" data-tip="Previous">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M12.5 4.5 7 10l5.5 5.5" />
          </svg>
        </button>
        <span className="toolbar__count">{labelFor(index)}</span>
        <button type="button" className="tool" onClick={() => step(1)} disabled={index === total - 1} aria-label="Next page" data-tip="Next">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M7.5 4.5 13 10l-5.5 5.5" />
          </svg>
        </button>

        <span className="toolbar__sep" />

        <div className="seg" role="radiogroup" aria-label="Lettering" data-value={prefs.script}>
          <span className="seg__thumb" aria-hidden="true" />
          <button
            type="button"
            role="radio"
            aria-checked={prefs.script === 'hand'}
            className="seg__opt seg__opt--hand"
            onClick={() => prefs.setScript('hand')}
            aria-label="Handwritten"
            data-tip="Handwritten"
          >
            Aa
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={prefs.script === 'type'}
            className="seg__opt seg__opt--type"
            onClick={() => prefs.setScript('type')}
            aria-label="Printed"
            data-tip="Printed"
          >
            Aa
          </button>
        </div>

        <button type="button" className="tool tool--size" onClick={() => prefs.resize(-1)} disabled={!prefs.canShrink} aria-label="Smaller text" data-tip="Smaller">
          <span style={{ fontSize: '.78rem' }}>A</span>
        </button>
        <button type="button" className="tool tool--size" onClick={() => prefs.resize(1)} disabled={!prefs.canGrow} aria-label="Larger text" data-tip="Bigger">
          <span style={{ fontSize: '1.1rem' }}>A</span>
        </button>
      </div>
      <p className="hint" aria-hidden="true">
        <kbd>←</kbd> <kbd>→</kbd> turn pages · <kbd>esc</kbd> contents
      </p>
    </div>
  )
}
