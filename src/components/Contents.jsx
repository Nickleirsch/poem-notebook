import { poems } from '../lib/poems'
import { useInk } from '../lib/ink'

// 0 = heading, 1.. = titles
const texts = ['Contents', ...poems.map((p) => p.title)]

export default function Contents({ go, still }) {
  const { writing, finish, at } = useInk('contents', texts, still)

  return (
    <div className={`writing${writing ? ' is-writing' : ''}`} onPointerDown={writing ? finish : undefined}>
      <header className="toc__head">
        <h2 className="page-title">
          <span className="ink" style={at(0)}>
            Contents
          </span>
        </h2>
      </header>

      <ol className="toc">
        {poems.map((poem, i) => (
          <li key={poem.slug} style={at(i + 1)}>
            <a
              href={`/${poem.slug}`}
              onClick={(e) => {
                e.preventDefault()
                go(i + 2)
              }}
            >
              <span className="toc__name">
                <span className="ink">{poem.title}</span>
              </span>
              <span className="toc__dots" aria-hidden="true" />
              <span className="toc__num">{i + 1}</span>
            </a>
          </li>
        ))}
      </ol>

    </div>
  )
}
