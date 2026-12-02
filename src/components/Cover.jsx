import config from '../config'
import { Holes } from './Binding'
import { Arrow } from './Doodles'

export default function Cover({ go }) {
  return (
    <div className="page cover">
      <Holes />
      <span className="cover__band" aria-hidden="true" />
      <div className="cover__label">
        <span className="tape tape--l" />
        <span className="tape tape--r" />
        <h1 className="cover__title">{config.title}</h1>
        <p className="cover__field">
          <span className="cover__field-label">{config.ownerLabel}</span>
          <span className="cover__field-value">{config.author}</span>
        </p>
      </div>
      <button type="button" className="cover__open" onClick={() => go(1)}>
        <span className="cover__hint">
          open <Arrow className="cover__arrow" />
        </span>
      </button>
    </div>
  )
}
