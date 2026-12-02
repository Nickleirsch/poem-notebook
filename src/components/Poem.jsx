import { useMemo } from 'react'
import { useInk } from '../lib/ink'

// Line indices into the ink timeline: 0 = title, 1 = meta, 2.. = body lines, then note.
const BODY = 2

function toStanzas(lines) {
  const stanzas = [[]]
  lines.forEach((text, i) => {
    if (text) stanzas.at(-1).push({ text, i: i + BODY })
    else stanzas.push([])
  })
  return stanzas.filter((s) => s.length)
}

export default function Poem({ poem, still }) {
  const meta = [poem.by && `by ${poem.by}`, poem.for && `for ${poem.for}`, poem.date].filter(Boolean).join(' · ')
  const noteIndex = BODY + poem.lines.length + 1

  const texts = useMemo(
    () => [poem.title, meta, ...poem.lines, '', poem.note || ''],
    [poem, meta],
  )
  const stanzas = useMemo(() => toStanzas(poem.lines), [poem])
  const { writing, finish, at } = useInk(`poem:${poem.slug}`, texts, still)

  return (
    <div className={`writing${writing ? ' is-writing' : ''}`} onPointerDown={writing ? finish : undefined}>
      <header className="poem__head">
        <h2 className="page-title">
          <span className="ink" style={at(0)}>
            {poem.title}
          </span>
        </h2>
        {meta && (
          <p className="poem__meta">
            <span className="ink" style={at(1)}>
              {meta}
            </span>
          </p>
        )}
      </header>

      {stanzas.map((stanza, s) => (
        <p className="stanza" key={s}>
          {stanza.map(({ text, i }) => (
            <span className="line" key={i}>
              <span className="ink" style={at(i)}>
                {text}
              </span>
            </span>
          ))}
        </p>
      ))}

      {poem.note && (
        <p className="poem__note">
          <span className="ink" style={at(noteIndex)}>
            {poem.note}
          </span>
        </p>
      )}
    </div>
  )
}
