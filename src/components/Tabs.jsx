const COLORS = ['#e8a598', '#f0c76a', '#9fc9a5', '#8fb5dc', '#c8a7dc', '#f1a7c1', '#a6d6cf', '#f2b48a']

export default function Tabs({ pages, active, go }) {
  return (
    <nav className="tabs" aria-label="Pages">
      {pages.map((page, i) => {
        if (page.kind === 'cover') return null
        const isContents = page.kind === 'contents'
        return (
          <a
            key={page.slug}
            href={`/${page.slug}`}
            className={`tab${i === active ? ' is-active' : ''}`}
            style={{ '--tab': isContents ? '#e9dcc3' : COLORS[(page.number - 1) % COLORS.length] }}
            aria-current={i === active ? 'page' : undefined}
            aria-label={page.title}
            onClick={(e) => {
              e.preventDefault()
              go(i)
            }}
          >
            <span className="tab__label" aria-hidden="true">
              {isContents ? '✎' : page.number}
            </span>
            <span className="tab__tip" aria-hidden="true">
              {page.title}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
