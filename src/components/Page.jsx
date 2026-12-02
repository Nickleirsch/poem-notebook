import Cover from './Cover'
import Contents from './Contents'
import Poem from './Poem'
import { Holes } from './Binding'
import { Arrow } from './Doodles'

export default function Page({ page, index, total, go, step, still = false }) {
  if (page.kind === 'cover') return <Cover go={go} />

  const isLast = index === total - 1

  return (
    <article className={`page paper page--${page.kind}`} aria-label={page.title}>
      <Holes />
      <div className="page__scroll">
        <div className="page__inner">
          {page.kind === 'contents' ? <Contents go={go} still={still} /> : <Poem poem={page.poem} still={still} />}
        </div>
      </div>
      <footer className="page__foot">
        <button type="button" className="turn turn--prev" onClick={() => step(-1)}>
          <Arrow className="turn__arrow" />
          <span>back</span>
        </button>
        <span className="page__num">{page.kind === 'contents' ? 'i' : page.number}</span>
        {isLast ? (
          <span className="turn turn--end">fin.</span>
        ) : (
          <button type="button" className="turn turn--next" onClick={() => step(1)}>
            <span>next</span>
            <Arrow className="turn__arrow" />
          </button>
        )}
      </footer>
    </article>
  )
}
