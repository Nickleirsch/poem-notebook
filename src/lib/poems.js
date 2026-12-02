// Every .txt file in /poems is bundled at build time. Drop a file in, redeploy, done.
// Files are ordered by filename, so prefix them: 01-..., 02-..., etc.
//
// Format:
//   Title on the first line
//   by: optional          <- optional lines right under the title
//   date: optional
//   for: optional
//   note: optional
//
//   The poem. Blank lines separate stanzas. Leading spaces are kept.
const files = import.meta.glob('../../poems/*.txt', { query: '?raw', import: 'default', eager: true })

const META = /^\s*(by|date|for|note)\s*:\s*(.+)$/i
const RESERVED = new Set(['', 'contents'])

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

function parse(path, raw) {
  const file = path.split('/').pop().replace(/\.txt$/i, '')
  const lines = raw.replace(/^﻿/, '').replace(/\r\n?/g, '\n').split('\n')

  while (lines.length && !lines[0].trim()) lines.shift()
  const title = lines.shift()?.trim() || file

  const meta = {}
  while (lines.length && META.test(lines[0])) {
    const [, key, value] = lines.shift().match(META)
    meta[key.toLowerCase()] = value.trim()
  }

  while (lines.length && !lines[0].trim()) lines.shift()
  while (lines.length && !lines.at(-1).trim()) lines.pop()

  // Normalise: trim line ends, collapse runs of blank lines into one stanza break.
  const body = []
  for (const line of lines) {
    const text = line.trimEnd()
    if (!text && body.at(-1) === '') continue
    body.push(text)
  }

  return { file, title, ...meta, lines: body, slug: slugify(file.replace(/^\d+[\s._-]*/, '')) || slugify(title) }
}

const used = new Set()

export const poems = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, raw]) => {
    const poem = parse(path, raw)
    let slug = poem.slug
    for (let n = 2; RESERVED.has(slug) || used.has(slug); n++) slug = `${poem.slug || 'poem'}-${n}`
    used.add(slug)
    return { ...poem, slug }
  })
